"use client";

import { formatMoney, products } from "@zirut/commerce";
import { ProductImage } from "../product-image";
import { useStore } from "./store";

export function Catalogue() {
  const { open, add } = useStore();
  return (
    <section id="shop">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">The harvest</div>
          <h2>Choose your pack</h2>
          <p>
            Choose your pack and quantity, then press Buy Now to continue to
            checkout. You can also buy through our marketplace links.
          </p>
        </div>
        <p className="shop-count">{products.length} makhana selections</p>
        <div className="grid">
          {products.map((product) => (
            <article
              key={product.id}
              className="card collection-card clickable-product"
            >
              <button
                className="art"
                type="button"
                aria-haspopup="dialog"
                aria-label={`Open ${product.name} product details`}
                onClick={() => open({ kind: "product", product })}
              >
                <ProductImage product={product} />
              </button>
              <h3 className="collection-name">
                {product.name.replace(/\s*\d+\s*g(?:m)?\b/gi, "").trim()}
              </h3>
              <div className="collection-meta">
                <div className="collection-price">
                  <span className="price-display">
                    <span className="sr-only">Price </span>
                    <strong>{formatMoney(product.pricePaise)}</strong>
                  </span>
                  <button
                    className="price-cart-button"
                    type="button"
                    disabled={!product.inStock}
                    aria-label={`Add ${product.name} to cart`}
                    onClick={() =>
                      add(
                        [
                          {
                            productId: product.id,
                            size: product.sizes[0],
                            quantity: 1,
                          },
                        ],
                        product.name + " added to cart",
                      )
                    }
                  >
                    {product.inStock ? "Add to cart" : "Out of stock"}
                  </button>
                </div>
                <div className="collection-weight">
                  <span className="sr-only">Pack size </span>
                  {product.sizes[0] === "Pack as listed"
                    ? "View pack"
                    : product.sizes[0]}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
