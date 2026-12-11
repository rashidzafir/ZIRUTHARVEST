import "server-only";
import {
  decodeOrder,
  getPool,
  transaction,
  type OrderRow,
  type ResultSetHeader,
  type RowDataPacket,
} from "@zirut/db";

export const pageSize = 25;
export const progress = {
  unfulfilled: "processing",
  processing: "shipped",
  shipped: "delivered",
  delivered: null,
} as const;
export const labels = {
  unfulfilled: "Unfulfilled",
  processing: "Processing",
  shipped: "Shipped",
  delivered: "Delivered",
};
export const time = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export async function listOrders(
  filter: "paid" | "pending" | "all",
  page: number,
) {
  const where = filter === "all" ? "" : " WHERE payment_status = ?";
  const values = filter === "all" ? [] : [filter];
  const [rows] = await getPool().execute<OrderRow[]>(
    "SELECT * FROM orders" +
      where +
      " ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?",
    [...values, pageSize + 1, (page - 1) * pageSize],
  );
  return rows.map(decodeOrder);
}

export interface EnquiryRow extends RowDataPacket {
  id: string;
  name: string;
  phone: string;
  selection: string;
  quantity: number;
  unit: string;
  rate: number;
  notes: string | null;
  created_at: Date;
}

export async function listEnquiries(page: number) {
  const [rows] = await getPool().execute<EnquiryRow[]>(
    "SELECT * FROM wholesale_enquiries ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?",
    [pageSize + 1, (page - 1) * pageSize],
  );
  return rows;
}

export async function advanceFulfillment(
  id: string,
  from: keyof typeof progress,
  admin: number,
) {
  const next = progress[from];
  if (!next) return false;
  return transaction(async (connection) => {
    const [result] = await connection.execute<ResultSetHeader>(
      "UPDATE orders SET fulfillment_status = ? WHERE id = ? AND payment_status = 'paid' AND fulfillment_status = ?",
      [next, id, from],
    );
    if (!result.affectedRows) return false;
    await connection.execute(
      "INSERT INTO fulfillment_history (order_id, admin_user_id, previous_status, next_status) VALUES (?, ?, ?, ?)",
      [id, admin, from, next],
    );
    return true;
  });
}
