"use client";

import { useState, type CSSProperties } from "react";
import { flavours, formatMoney, productById } from "@zirut/commerce";
import { useStore } from "./store";
import { ProductImage } from "../product-image";

const limit = 10;
const options = flavours
  .map((flavour) => ({ ...flavour, product: productById.get(flavour.id)! }))
  .filter((option) => option.product.inStock);

export function Assortment() {
  const { add } = useStore();
  const [selection, setSelection] = useState<string[]>([]);
  const count = selection.length;
  const total = formatMoney(
    selection.reduce((sum, id) => sum + productById.get(id)!.pricePaise, 0),
  );
  return (
    <section id="combo">
      <div className="wrap">
        <div className="enquiry-panel">
          <div className="head">
            <div className="eyebrow">Make it yours</div>
            <h2>Build your makhana assortment</h2>
            <p>
              Choose your favourite roasted makhana flavours. Mix, match and
              repeat to build a combo of 1 to 10 packs.
            </p>
          </div>
          <div className="combo-layout">
            <div className="combo-catalogue">
              <h3 className="combo-step">
                1. Select flavours <span>(click to add)</span>
              </h3>
              <div className="combo-products">
                {options.map(({ id, name, note, tint, product }) => {
                  const selected = selection.filter(
                    (item) => item === id,
                  ).length;
                  return (
                    <article
                      className={`combo-item ${selected ? "is-selected" : ""}`}
                      style={{ "--flavour-tint": tint } as CSSProperties}
                      key={id}
                    >
                      <span className="combo-weight">
                        {product.sizes[0] === "Pack as listed"
                          ? "See pack"
                          : product.sizes[0]}
                      </span>
                      <span className="combo-item-count" hidden={!selected}>
                        {selected} selected
                      </span>
                      <div className="combo-product-art">
                        <ProductImage product={product} />
                      </div>
                      <h3>{name}</h3>
                      <p className="combo-flavour-note">{note}</p>
                      <p className="combo-unit-price">
                        {formatMoney(product.pricePaise)} / pack
                      </p>
                      <button
                        className="btn"
                        type="button"
                        disabled={count >= limit}
                        aria-label={`Add ${name} to your combo`}
                        onClick={() =>
                          setSelection((items) =>
                            items.length >= limit ? items : [...items, id],
                          )
                        }
                      >
                        + Add
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="combo-summary">
              <div className="combo-summary-heading">
                <div>
                  <h3>Your custom combo</h3>
                  <p>1–10 packs · roasted makhana</p>
                </div>
                <strong id="combo-progress" role="status">
                  {count}/10 filled
                </strong>
              </div>
              <div
                className="combo-slots"
                role="group"
                aria-label="Your ten assortment slots"
              >
                {Array.from({ length: limit }, (_, index) => {
                  const option = options.find(
                    (item) => item.id === selection[index],
                  );
                  return option ? (
                    <button
                      key={index}
                      className="combo-slot filled"
                      type="button"
                      aria-label={`Remove ${option.name} from slot ${index + 1}`}
                      onClick={() =>
                        setSelection((items) =>
                          items.filter((_, i) => i !== index),
                        )
                      }
                    >
                      <span className="slot-remove" aria-hidden="true">
                        ×
                      </span>
                      <ProductImage product={option.product} sizes="70px" />
                      <span className="slot-name">{option.name}</span>
                    </button>
                  ) : (
                    <div
                      className="combo-slot"
                      key={index}
                      aria-label={`Empty slot ${index + 1}`}
                    >
                      <span className="slot-plus" aria-hidden="true">
                        +
                      </span>
                      <span className="slot-number">#{index + 1}</span>
                    </div>
                  );
                })}
              </div>
              <p className="combo-hint">
                {count
                  ? "Your combo is ready to add to cart. Click a filled slot to remove a pack."
                  : "Choose 1 to 10 packs. You can repeat your favourite flavours."}
              </p>
              <div className="combo-checkout">
                <div className="combo-totals">
                  <div className="combo-selected-line">
                    <span>Selected items ({count}):</span>
                    <strong>{total}</strong>
                  </div>
                  <div className="combo-total-line">
                    <div>
                      <span>Total amount</span>
                      <strong>{total}</strong>
                    </div>
                    <span className="combo-remaining">
                      {count === limit
                        ? "Maximum 10 packs selected"
                        : count
                          ? `Ready to add · up to ${limit - count} more packs optional`
                          : "Select at least 1 pack to continue"}
                    </span>
                  </div>
                </div>
                <button
                  className="btn"
                  id="combo-add"
                  type="button"
                  disabled={!count}
                  onClick={() => {
                    if (
                      add(
                        selection.map((productId) => ({
                          productId,
                          size: productById.get(productId)!.sizes[0],
                          quantity: 1,
                        })),
                        `Your ${count}-pack roasted makhana combo was added to your cart`,
                      )
                    )
                      setSelection([]);
                  }}
                >
                  Add {count} {count === 1 ? "snack" : "snacks"} to cart
                </button>
                <button
                  className="detail-link"
                  id="combo-reset"
                  type="button"
                  disabled={!count}
                  onClick={() => setSelection([])}
                >
                  Start again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
