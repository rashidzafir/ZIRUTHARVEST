"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatMoney, productById, type CartLine } from "@zirut/commerce";
import { Dialog } from "../dialog";
import { getCart, setCart } from "./cart-state";
import { loadRazorpay } from "./razorpay-client";
import { orderTotal, useStore } from "./store";

type Attempt = {
  reference: string;
  fingerprint: string;
  items: CartLine[];
  confirming: boolean;
};
type OrderResponse =
  | { status: "paid" }
  | {
      status: "pending";
      keyId: string;
      amount: number;
      currency: string;
      orderId: string;
    };
const storageKey = "zirut-checkout-attempt";
function readAttempt(): Attempt | null {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || "null");
    return value?.reference &&
      typeof value.fingerprint === "string" &&
      Array.isArray(value.items)
      ? value
      : null;
  } catch {
    return null;
  }
}

function writeAttempt(attempt: Attempt | null) {
  try {
    if (attempt) localStorage.setItem(storageKey, JSON.stringify(attempt));
    else localStorage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
}

async function post<T>(step: string, data: object): Promise<T> {
  const response = await fetch("/api/checkout/" + step, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(18000),
  });
  const body = await response.json();
  if (step === "status" && response.status === 404)
    return { status: "missing" } as T;
  if (!response.ok)
    throw new Error(
      body.error || "The payment service is temporarily unavailable.",
    );
  return body;
}

async function fingerprint(data: object) {
  const encoded = new TextEncoder().encode(JSON.stringify(data));
  return Array.from(
    new Uint8Array(await crypto.subtle.digest("SHA-256", encoded)),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
}

export function Checkout({ close }: { close: () => void }) {
  const { cart, open } = useStore();
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [working, setWorking] = useState(false);
  const [paid, setPaid] = useState("");
  const [attempt, setAttempt] = useState(readAttempt);
  const busy = useRef(false);
  const persisted = useRef(true);
  const total = orderTotal(cart);
  const confirming = Boolean(attempt?.confirming);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/store-config", { signal: controller.signal, cache: "no-store" })
      .then((response) => response.json())
      .then((config) => setEnabled(config.paymentsEnabled === true))
      .catch(() => {
        if (!controller.signal.aborted) setEnabled(false);
      });
    return () => controller.abort();
  }, []);

  function finish(order: Attempt) {
    const saved = readAttempt();
    if (saved?.reference === order.reference || !persisted.current) {
      writeAttempt(null);
      const purchased = new Map(
        order.items.map((line) => [
          JSON.stringify([line.productId, line.size]),
          line.quantity,
        ]),
      );
      setCart(
        getCart()
          .map((line) => ({
            ...line,
            quantity:
              line.quantity -
              (purchased.get(JSON.stringify([line.productId, line.size])) || 0),
          }))
          .filter((line) => line.quantity > 0),
      );
    }
    setAttempt(null);
    setPaid(order.reference);
  }

  async function checkStatus(order: Attempt) {
    setWorking(true);
    try {
      const response = await post<{ status: string }>("status", {
        reference: order.reference,
      });
      if (response.status === "paid") finish(order);
      else setMessage("Payment is awaiting confirmation. Check again shortly.");
    } catch {
      setMessage(
        "We couldn't confirm payment yet. Please check again or contact us with your reference.",
      );
    } finally {
      setWorking(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || confirming || !enabled || !cart.length) return;
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) || "").trim();
    const customer = {
      name: value("name"),
      email: value("email"),
      phone: value("phone").replace(/[ ()-]/g, ""),
      address: value("address"),
      city: value("city"),
      state: value("state"),
      pincode: value("pincode"),
    };
    const items = getCart();
    busy.current = true;
    setWorking(true);
    setMessage("Opening secure checkout…");
    const unlock = () => {
      busy.current = false;
      setWorking(false);
    };
    try {
      const identity = await fingerprint({ items, customer });
      const existing = readAttempt() || attempt;
      if (existing?.confirming) {
        setAttempt(existing);
        setMessage("Your previous payment is awaiting confirmation.");
        unlock();
        return;
      }
      if (existing) {
        const previous = await post<{ status: string }>("status", {
          reference: existing.reference,
        });
        if (previous.status === "paid") {
          finish(existing);
          unlock();
          return;
        }
        if (previous.status === "confirming") {
          const pending = { ...existing, confirming: true };
          persisted.current = writeAttempt(pending);
          setAttempt(pending);
          setMessage("Your previous payment is awaiting confirmation.");
          unlock();
          return;
        }
      }
      const current =
        existing?.fingerprint === identity
          ? existing
          : {
              reference: crypto.randomUUID(),
              fingerprint: identity,
              items,
              confirming: false,
            };
      const Razorpay = await loadRazorpay();
      persisted.current = writeAttempt(current);
      setAttempt(current);
      const order = await post<OrderResponse>("order", {
        reference: current.reference,
        items,
        customer,
      });
      if (order.status === "paid") {
        finish(current);
        unlock();
        return;
      }
      if (order.currency !== "INR" || order.amount !== orderTotal(items))
        throw new Error(
          "The order total changed. Refresh the storefront before paying.",
        );
      let verifying = false;
      const checkout = new Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "Zirut Harvest",
        description: "Makhana order · tax and shipping included",
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        theme: {
          color: getComputedStyle(document.documentElement)
            .getPropertyValue("--leaf")
            .trim(),
        },
        modal: {
          ondismiss: () => {
            if (!verifying) {
              setMessage("Checkout was closed. Your cart is saved.");
              unlock();
            }
          },
        },
        handler: (result) => {
          verifying = true;
          const pending = { ...current, confirming: true };
          persisted.current = writeAttempt(pending);
          setAttempt(pending);
          setMessage("Confirming your payment…");
          void post<{ status: string }>("verify", {
            reference: current.reference,
            ...result,
          })
            .then((response) => {
              if (response.status === "paid") finish(pending);
              else
                setMessage(
                  "Payment is awaiting confirmation. Check again shortly.",
                );
            })
            .catch(() =>
              setMessage(
                "Your payment confirmation is pending. Check the order status before paying again.",
              ),
            )
            .finally(unlock);
        },
      });
      checkout.on("payment.failed", () =>
        setMessage("Payment failed. You can retry in the Razorpay window."),
      );
      checkout.open();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Checkout is temporarily unavailable.",
      );
      unlock();
    }
  }

  return (
    <Dialog
      id="checkout-dialog"
      title="Checkout"
      className="checkout-dialog"
      onClose={() => {
        if (!working) close();
      }}
    >
      {paid ? (
        <div role="status" className="checkout-result">
          <h3>Payment received</h3>
          <p>Your order is confirmed.</p>
          <p>
            Order reference <strong>{paid}</strong>
          </p>
        </div>
      ) : confirming && attempt ? (
        <div className="checkout-result">
          <h3>Payment confirmation</h3>
          <p>
            Order reference <strong>{attempt.reference}</strong>
          </p>
          <p role="status">
            {message || "Check the status of your previous payment."}
          </p>
          <button
            className="btn"
            type="button"
            disabled={working}
            onClick={() => checkStatus(attempt)}
          >
            Check payment status
          </button>
        </div>
      ) : (
        <div className="checkout-layout">
          <div>
            <h3>Your order</h3>
            {cart.map((item) => (
              <div key={item.productId + item.size} className="checkout-line">
                <span>
                  {productById.get(item.productId)?.name} · {item.size} ×{" "}
                  {item.quantity}
                </span>
                <strong>{formatMoney(orderTotal([item]))}</strong>
              </div>
            ))}
            <div className="order-total">
              <span>Total payable</span>
              <strong>{formatMoney(total)}</strong>
            </div>
            <p className="fine">
              Tax and shipping included. Your order is confirmed after payment
              succeeds.
            </p>
            <button
              className="detail-link"
              type="button"
              disabled={working}
              onClick={() => open({ kind: "cart" })}
            >
              Edit your cart
            </button>
          </div>
          <form onSubmit={submit}>
            <h3>Delivery details</h3>
            <div className="checkout-fields">
              <label className="field">
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />
              </label>
              <label className="field">
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={150}
                />
              </label>
              <label className="field">
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  minLength={10}
                  maxLength={18}
                  required
                />
              </label>
              <label className="field">
                Street address
                <textarea
                  name="address"
                  autoComplete="street-address"
                  rows={2}
                  required
                  maxLength={500}
                />
              </label>
              <label className="field">
                City
                <input
                  name="city"
                  autoComplete="address-level2"
                  required
                  maxLength={100}
                />
              </label>
              <label className="field">
                State
                <input
                  name="state"
                  autoComplete="address-level1"
                  required
                  maxLength={100}
                />
              </label>
              <label className="field">
                PIN code
                <input
                  name="pincode"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  pattern="[1-9][0-9]{5}"
                  maxLength={6}
                  required
                />
              </label>
              <label className="field">
                Country
                <input value="India" autoComplete="country-name" readOnly />
              </label>
            </div>
            <p className="fine" role="status">
              {message ||
                (enabled === null
                  ? "Checking payment availability…"
                  : enabled
                    ? "Pay by UPI, card or netbanking through Razorpay."
                    : "Online payment is currently unavailable. You can buy through our marketplace links.")}
            </p>
            <button
              className="btn"
              type="submit"
              disabled={!enabled || working || !cart.length}
            >
              {enabled === false
                ? "Online payments coming soon"
                : "Pay securely with Razorpay →"}
            </button>
          </form>
        </div>
      )}
    </Dialog>
  );
}
