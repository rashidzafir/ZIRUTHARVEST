import "server-only";
import type { PoolConnection, RowDataPacket } from "mysql2/promise";
import { getPool } from "./pool.mjs";

export { getPool };
export type { ResultSetHeader, RowDataPacket } from "mysql2/promise";

type Customer = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};
type Items = {
  name: string;
  size: string;
  quantity: number;
  unitAmount: number;
}[];

export interface OrderRow extends RowDataPacket {
  id: string;
  request_hash: string;
  razorpay_order_id: string | null;
  razorpay_payment_id: string | null;
  amount: number;
  currency: string;
  payment_status: "pending" | "paid";
  fulfillment_status: "unfulfilled" | "processing" | "shipped" | "delivered";
  customer: Customer;
  items: Items;
  created_at: Date;
}

type StoredOrder = Omit<OrderRow, "customer" | "items"> & {
  customer: Customer | string;
  items: Items | string;
};

export function decodeOrder(row: StoredOrder): OrderRow {
  return {
    ...row,
    customer:
      typeof row.customer === "string"
        ? JSON.parse(row.customer)
        : row.customer,
    items: typeof row.items === "string" ? JSON.parse(row.items) : row.items,
  } as OrderRow;
}

export async function transaction<T>(
  run: (connection: PoolConnection) => Promise<T>,
): Promise<T> {
  const connection = await getPool().getConnection();
  try {
    await connection.beginTransaction();
    const result = await run(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}
