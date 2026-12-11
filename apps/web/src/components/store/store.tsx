"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  formatMoney,
  productById,
  type CartLine,
  type Product,
} from "@zirut/commerce";
import { emptyCart, getCart, setCart, subscribeCart } from "./cart-state";
import { Dialog } from "../dialog";
import { ProductImage } from "../product-image";

const ProductDetails = dynamic(() =>
  import("./product-details").then((module) => module.ProductDetails),
);
const Checkout = dynamic(() =>
  import("./checkout").then((module) => module.Checkout),
);
const Account = dynamic(() =>
  import("./account").then((module) => module.Account),
);

type Panel =
  | { kind: "cart" | "checkout" | "account" }
  | { kind: "product"; product: Product };
type Store = {
  cart: CartLine[];
  open: (panel: Panel) => void;
  add: (items: CartLine[], message: string) => boolean;
  notify: (message: string) => void;
};
const Context = createContext<Store | null>(null);
export function useStore() {
  const store = useContext(Context);
  if (!store) throw new Error("StoreProvider is required.");
  return store;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const cart = useSyncExternalStore(subscribeCart, getCart, emptyCart);
  const [panel, open] = useState<Panel | null>(null);
  const [notice, setNotice] = useState<{ message: string }>();
  const close = () => open(null);

  useEffect(() => {
    if (!notice) return;
    const timeout = window.setTimeout(() => setNotice(undefined), 3000);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    function readProductLink() {
      const match = location.hash.match(/^#product-([a-z0-9-]+)$/);
      const product = match && productById.get(match[1]);
      if (product) open({ kind: "product", product });
    }
    readProductLink();
    window.addEventListener("hashchange", readProductLink);
    return () => window.removeEventListener("hashchange", readProductLink);
  }, []);

  function notify(message: string) {
    setNotice({ message });
  }
  function add(items: CartLine[], message: string) {
    const updated = getCart().map((line) => ({ ...line }));
    for (const added of items) {
      const line = updated.find(
        (item) =>
          item.productId === added.productId && item.size === added.size,
      );
      if ((line?.quantity ?? 0) + added.quantity > 99) {
        notify("You can add up to 99 of each pack.");
        return false;
      }
      if (line) line.quantity += added.quantity;
      else updated.push({ ...added });
    }
    setCart(updated);
    notify(message);
    return true;
  }

  return (
    <Context.Provider value={{ cart, open, add, notify }}>
      {children}
      {panel?.kind === "cart" && <Cart close={close} />}
      {panel?.kind === "checkout" && <Checkout close={close} />}
      {panel?.kind === "product" && (
        <ProductDetails
          key={panel.product.id}
          product={panel.product}
          close={close}
        />
      )}
      {panel?.kind === "account" && <Account close={close} />}
      <div className="notice" id="shop-notice" role="status" hidden={!notice}>
        {notice?.message}
      </div>
    </Context.Provider>
  );
}

export function orderTotal(cart: CartLine[]) {
  return cart.reduce(
    (sum, line) =>
      sum + (productById.get(line.productId)?.pricePaise ?? 0) * line.quantity,
    0,
  );
}

function Cart({ close }: { close: () => void }) {
  const { cart, open } = useStore();
  return (
    <Dialog id="cart-dialog" title="Your cart" onClose={close}>
      {cart.length === 0 ? (
        <p className="empty-cart">
          Your cart is empty. Add your favourite makhana to get started.
        </p>
      ) : (
        <>
          {cart.map((line) => {
            const product = productById.get(line.productId)!;
            const key = line.productId + line.size;
            return (
              <div className="cart-row" key={key}>
                <div className="cart-row-top">
                  <strong>
                    {product.name} · {line.size}
                  </strong>
                  <button
                    type="button"
                    className="detail-link"
                    onClick={() =>
                      setCart(
                        getCart().filter(
                          (item) => item.productId + item.size !== key,
                        ),
                      )
                    }
                  >
                    Remove
                  </button>
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-photo">
                    <ProductImage product={product} sizes="70px" />
                  </div>
                  <div>
                    <p>{formatMoney(product.pricePaise)} per pack</p>
                    <label className="quantity">
                      Quantity{" "}
                      <input
                        key={line.quantity}
                        type="number"
                        min={1}
                        max={99}
                        step={1}
                        required
                        defaultValue={line.quantity}
                        aria-label={`Quantity for ${product.name} ${line.size}`}
                        onBlur={(event) => {
                          const input = event.currentTarget;
                          if (!input.reportValidity()) {
                            input.value = String(line.quantity);
                            return;
                          }
                          setCart(
                            getCart().map((item) =>
                              item.productId + item.size === key
                                ? { ...item, quantity: input.valueAsNumber }
                                : item,
                            ),
                          );
                        }}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") event.currentTarget.blur();
                        }}
                      />
                    </label>
                  </div>
                  <strong>
                    {formatMoney(product.pricePaise * line.quantity)}
                  </strong>
                </div>
              </div>
            );
          })}
          <div className="cart-bottom">
            <div className="order-total">
              <span>Total</span>
              <strong>{formatMoney(orderTotal(cart))}</strong>
            </div>
            <p className="fine">
              Tax and shipping are included in the displayed prices.
            </p>
            <button
              className="btn"
              type="button"
              onClick={() => open({ kind: "checkout" })}
            >
              Proceed to checkout →
            </button>
            <button
              className="detail-link"
              type="button"
              onClick={() => setCart([])}
            >
              Clear cart
            </button>
          </div>
        </>
      )}
    </Dialog>
  );
}
