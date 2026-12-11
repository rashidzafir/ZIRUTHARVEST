import Link from "next/link";
import { formatMoney } from "@zirut/commerce";
import type { OrderRow } from "@zirut/db";
import { logoutAction } from "./actions";
import { FulfillmentForm } from "@/components/forms";
import { requireAdmin } from "@/lib/auth";
import {
  labels,
  listEnquiries,
  listOrders,
  pageSize,
  progress,
  time,
} from "@/lib/operations";

type Search = { view?: string; status?: string; page?: string };

function pageUrl(view: string, status: string, number = 1) {
  const params = new URLSearchParams({ view });
  if (view === "orders") params.set("status", status);
  if (number > 1) params.set("page", String(number));
  return "/?" + params;
}

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const admin = await requireAdmin();
  const query = await searchParams;
  const view = query.view === "enquiries" ? "enquiries" : "orders";
  const filter =
    query.status === "pending" || query.status === "all"
      ? query.status
      : "paid";
  const requestedPage = Number(query.page);
  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= 10000
      ? requestedPage
      : 1;
  const orders = view === "orders" ? await listOrders(filter, page) : [];
  const enquiries = view === "enquiries" ? await listEnquiries(page) : [];
  const rows = view === "orders" ? orders.length : enquiries.length;
  return (
    <>
      <header className="topbar">
        <div className="wrap bar">
          <Link href="/" className="brand">
            Zirut Harvest <span>Admin</span>
          </Link>
          <div className="account">
            <span>{admin.email}</span>
            <form action={logoutAction}>
              <button className="secondary" type="submit">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="wrap dashboard">
        <nav aria-label="Admin sections" className="tabs">
          <Link
            href={pageUrl("orders", "paid")}
            aria-current={view === "orders" ? "page" : undefined}
          >
            Retail orders
          </Link>
          <Link
            href={pageUrl("enquiries", "")}
            aria-current={view === "enquiries" ? "page" : undefined}
          >
            Wholesale enquiries
          </Link>
        </nav>
        <div className="section-heading">
          <h1>{view === "orders" ? "Retail orders" : "Wholesale enquiries"}</h1>
          {view === "orders" && (
            <nav className="filters" aria-label="Payment status">
              {(["paid", "pending", "all"] as const).map((status) => (
                <Link
                  key={status}
                  href={pageUrl(view, status)}
                  aria-current={filter === status ? "page" : undefined}
                >
                  {status === "all"
                    ? "All orders"
                    : status === "paid"
                      ? "Paid"
                      : "Pending"}
                </Link>
              ))}
            </nav>
          )}
        </div>
        {rows === 0 && (
          <p className="card empty">
            {view === "orders"
              ? "No orders to show."
              : "No wholesale enquiries to show."}
          </p>
        )}
        {orders.slice(0, pageSize).map((order) => (
          <Order key={order.id} order={order} />
        ))}
        {enquiries.length > 0 && (
          <div className="card scroll">
            <table>
              <thead>
                <tr>
                  <th scope="col">Customer</th>
                  <th scope="col">Selection</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Estimate</th>
                  <th scope="col">Received</th>
                </tr>
              </thead>
              <tbody>
                {enquiries.slice(0, pageSize).map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>
                      <strong>{enquiry.name}</strong>
                      <br />
                      <a href={`tel:+91${enquiry.phone}`}>{enquiry.phone}</a>
                    </td>
                    <td>
                      {enquiry.selection}
                      {enquiry.notes && (
                        <>
                          <br />
                          {enquiry.notes}
                        </>
                      )}
                    </td>
                    <td>
                      {enquiry.quantity} {enquiry.unit}
                    </td>
                    <td>{formatMoney(enquiry.quantity * enquiry.rate)}</td>
                    <td>{time.format(enquiry.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {(page > 1 || rows > pageSize) && (
          <nav className="pagination" aria-label="Pagination">
            {page > 1 && (
              <Link href={pageUrl(view, filter, page - 1)}>← Previous</Link>
            )}
            <span>Page {page}</span>
            {rows > pageSize && (
              <Link href={pageUrl(view, filter, page + 1)}>Next →</Link>
            )}
          </nav>
        )}
      </main>
    </>
  );
}

function Order({ order }: { order: OrderRow }) {
  const next = progress[order.fulfillment_status];
  return (
    <details className="card order">
      <summary>
        <span>
          <strong>{order.customer.name}</strong>
          <small>{time.format(order.created_at)}</small>
        </span>
        <span>
          <strong>{formatMoney(order.amount)}</strong>
          <small>
            {order.payment_status === "paid" ? "Paid" : "Pending payment"}
          </small>
        </span>
        <span>{labels[order.fulfillment_status]}</span>
      </summary>
      <div className="order-body">
        <div>
          <h2>Delivery</h2>
          <address>
            {order.customer.address}
            <br />
            {order.customer.city}, {order.customer.state}{" "}
            {order.customer.pincode}
            <br />
            India
          </address>
          <a href={`mailto:${order.customer.email}`}>{order.customer.email}</a>
          <br />
          <a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a>
        </div>
        <div>
          <h2>Order items</h2>
          <ul className="order-items">
            {order.items.map((item, index) => (
              <li key={index}>
                {item.name} · {item.size} × {item.quantity}{" "}
                <strong>{formatMoney(item.unitAmount * item.quantity)}</strong>
              </li>
            ))}
          </ul>
        </div>
        <dl className="references">
          <div>
            <dt>Reference</dt>
            <dd>{order.id}</dd>
          </div>
          {order.razorpay_order_id && (
            <div>
              <dt>Razorpay order</dt>
              <dd>{order.razorpay_order_id}</dd>
            </div>
          )}
          {order.razorpay_payment_id && (
            <div>
              <dt>Razorpay payment</dt>
              <dd>{order.razorpay_payment_id}</dd>
            </div>
          )}
        </dl>
        {order.payment_status === "paid" && next && (
          <FulfillmentForm
            order={order.id}
            from={order.fulfillment_status}
            label={labels[next]}
          />
        )}
      </div>
    </details>
  );
}
