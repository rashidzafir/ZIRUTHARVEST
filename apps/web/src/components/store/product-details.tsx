"use client";

import { useRef, useState } from "react";
import {
  formatMoney,
  marketplaceUrl,
  markets,
  productPolicies,
  products,
  type Product,
} from "@zirut/commerce";
import { ProductImage } from "../product-image";
import { Dialog } from "../dialog";
import { useStore } from "./store";

const views = [
  { id: "front", name: "Full product image" },
  { id: "close", name: "Product close-up" },
  { id: "label", name: "Packaging close-up" },
];
const tabs = ["Product details", "Care guide", "Ordering & delivery"];

export function ProductDetails({
  product,
  close,
}: {
  product: Product;
  close: () => void;
}) {
  const { add, open, notify } = useStore();
  const [bundle, setBundle] = useState(1);
  const [size, setSize] = useState(product.sizes[0]);
  const [view, setView] = useState(views[0].id);
  const [tab, setTab] = useState(0);
  const [marketplace, setMarketplace] = useState(false);
  const [favourite, setFavourite] = useState(() =>
    savedFavourites().includes(product.id),
  );
  const quantityRef = useRef<HTMLInputElement>(null);

  function purchase(checkout: boolean) {
    const input = quantityRef.current;
    if (!input?.reportValidity()) return;
    const added = add(
      [{ productId: product.id, size, quantity: bundle * input.valueAsNumber }],
      product.name + " added to cart",
    );
    if (added && checkout) open({ kind: "checkout" });
  }

  async function share() {
    const url = new URL(location.href);
    url.hash = "product-" + product.id;
    try {
      if (navigator.share)
        await navigator.share({
          title: "Zirut Harvest · " + product.name,
          url: url.href,
        });
      else {
        await navigator.clipboard.writeText(url.href);
        notify("Product link copied");
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError"))
        notify("Could not share this product link.");
    }
  }

  return (
    <Dialog id="product-dialog" title={product.name} onClose={close}>
      <div className="product-detail-layout">
        <div className="detail-gallery">
          <div
            className="detail-thumbs"
            role="group"
            aria-label="Product image views"
          >
            {views.map((item) => (
              <button
                className="detail-thumb"
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={view === item.id}
                onClick={() => setView(item.id)}
              >
                <ProductImage product={product} sizes="80px" />
              </button>
            ))}
          </div>
          <div className="detail-stage" data-view={view}>
            <span className="detail-badge">
              {product.tag || "Premium quality"}
            </span>
            <ProductImage
              product={product}
              sizes="(max-width: 760px) 85vw, 485px"
            />
          </div>
        </div>
        <div className="detail-summary">
          <div className="detail-heading-row">
            <h3>{product.name}</h3>
            <button
              className="detail-favorite"
              type="button"
              aria-label={
                favourite
                  ? "Remove product from favourites"
                  : "Save product to favourites"
              }
              aria-pressed={favourite}
              onClick={() => {
                const current = savedFavourites();
                const next = favourite
                  ? current.filter((id) => id !== product.id)
                  : current.concat(product.id);
                try {
                  localStorage.setItem(
                    "zirut-favourites",
                    JSON.stringify(next),
                  );
                } catch {}
                setFavourite(!favourite);
              }}
            >
              {favourite ? "♥" : "♡"}
            </button>
          </div>
          <div className="product-price" aria-live="polite">
            <strong>{formatMoney(product.pricePaise * bundle)}</strong>
            {product.regularPricePaise > product.pricePaise && (
              <>
                <del>{formatMoney(product.regularPricePaise * bundle)}</del>
                <span className="detail-discount">
                  (
                  {Math.round(
                    100 * (1 - product.pricePaise / product.regularPricePaise),
                  )}
                  % OFF)
                </span>
              </>
            )}
          </div>
          <div className="detail-pack-label" id="detail-pack-label">
            Select pack size · {size}
          </div>
          {product.sizes.length > 1 && (
            <select
              aria-label="Product weight"
              value={size}
              onChange={(event) => setSize(event.target.value)}
            >
              {product.sizes.map((weight) => (
                <option key={weight}>{weight}</option>
              ))}
            </select>
          )}
          <div
            className="detail-packs"
            role="group"
            aria-labelledby="detail-pack-label"
          >
            {[1, 2, 3, 4].map((count) => (
              <button
                type="button"
                className="detail-pack"
                key={count}
                aria-pressed={bundle === count}
                onClick={() => {
                  setBundle(count);
                  if (
                    quantityRef.current &&
                    quantityRef.current.valueAsNumber > Math.floor(99 / count)
                  )
                    quantityRef.current.value = String(Math.floor(99 / count));
                }}
              >
                <span>{count === 1 ? "Single pack" : "Pack of " + count}</span>
                <strong>{formatMoney(product.pricePaise * count)}</strong>
              </button>
            ))}
          </div>
          <div className="detail-purchase">
            <div className="detail-stepper">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => quantityRef.current?.stepDown()}
              >
                −
              </button>
              <input
                ref={quantityRef}
                aria-label="Number of selected packs"
                type="number"
                min={1}
                max={Math.floor(99 / bundle)}
                required
                step={1}
                defaultValue={1}
              />
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => quantityRef.current?.stepUp()}
              >
                +
              </button>
            </div>
            <button
              className="detail-action"
              type="button"
              disabled={!product.inStock}
              onClick={() => purchase(false)}
            >
              Add to cart
            </button>
          </div>
          <div className="detail-buy-row">
            <button
              className="detail-action buy-now"
              type="button"
              disabled={!product.inStock}
              onClick={() => purchase(true)}
            >
              Buy it now
            </button>
            <a
              className="detail-action amazon"
              href={marketplaceUrl(markets[0], product)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buy on Amazon ↗
            </a>
          </div>
          <div className="detail-delivery">
            <p>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 5h12v13H2zM14 10h4l4 5v3h-8" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
              <span>
                <strong>ESTIMATED DELIVERY:</strong> 3 to 7 business days
              </span>
            </p>
            <p>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6zM8 12l3 3 5-6" />
              </svg>
              <span>Shipping and availability confirmed at checkout</span>
            </p>
          </div>
          <div className="detail-secondary">
            <button
              className="detail-link"
              type="button"
              aria-expanded={marketplace}
              onClick={() => setMarketplace(!marketplace)}
            >
              Other marketplaces
            </button>
            <button className="detail-link" type="button" onClick={share}>
              Share product
            </button>
          </div>
          {marketplace && (
            <div className="market-links">
              <div className="shops">
                {markets.map((market) => (
                  <a
                    key={market.name}
                    href={marketplaceUrl(market, product)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {market.name} ↗
                  </a>
                ))}
              </div>
              <p className="fine">
                Confirm the seller, price and availability before ordering.
              </p>
            </div>
          )}
        </div>
      </div>
      <div className="detail-information">
        <div
          className="tabs detail-tabs"
          role="tablist"
          aria-label="Product information"
        >
          {tabs.map((label, index) => (
            <button
              key={label}
              className="tab"
              id={`product-tab-${index}`}
              aria-controls={`product-info-${index}`}
              role="tab"
              type="button"
              aria-selected={tab === index}
              tabIndex={tab === index ? 0 : -1}
              onClick={() => setTab(index)}
              onKeyDown={(event) => {
                const next = {
                  ArrowLeft: (index + 2) % 3,
                  ArrowRight: (index + 1) % 3,
                  Home: 0,
                  End: 2,
                }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                setTab(next);
                document.getElementById(`product-tab-${next}`)?.focus();
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          id="product-info-0"
          role="tabpanel"
          aria-labelledby="product-tab-0"
          hidden={tab !== 0}
        >
          <p>{product.description}</p>
          <p className="fine">
            Check the pack label or seller listing for ingredients, nutrition
            and allergen information.
          </p>
        </div>
        <div
          id="product-info-1"
          role="tabpanel"
          aria-labelledby="product-tab-1"
          hidden={tab !== 1}
        >
          <p>
            Store in a cool, dry place away from sunlight. Reseal after opening
            or transfer to an airtight container. Follow the storage
            instructions and best-before date on your pack.
          </p>
        </div>
        <div
          id="product-info-2"
          role="tabpanel"
          aria-labelledby="product-tab-2"
          hidden={tab !== 2}
        >
          <p>
            For retail purchases, select a marketplace and confirm price,
            seller, delivery and returns on the listing.
          </p>
          <p>{productPolicies.shipping}</p>
          <p>{productPolicies.returns}</p>
          <a href="#journey" className="detail-link" onClick={close}>
            Ask about wholesale supply
          </a>
        </div>
        <div className="related-block">
          <h3>You may also like</h3>
          <div className="related-products">
            {products
              .filter((item) => item.id !== product.id)
              .slice(0, 3)
              .map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="related-product"
                  onClick={() => open({ kind: "product", product: item })}
                >
                  <span aria-hidden="true">
                    <ProductImage product={item} sizes="90px" />
                  </span>
                  <strong>{item.name}</strong>
                </button>
              ))}
          </div>
        </div>
      </div>
    </Dialog>
  );
}

function savedFavourites(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem("zirut-favourites") || "[]");
    return Array.isArray(value)
      ? value.filter((id) => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}
