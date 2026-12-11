"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  bulkMinimum,
  bulkRates,
  flavours,
  formatMoney,
  productById,
  roastedRate,
  whatsapp,
} from "@zirut/commerce";
import { Dialog } from "../dialog";
import { ProductImage } from "../product-image";

type Kind = keyof typeof bulkMinimum;
type Quality = keyof typeof bulkRates;
const grades = [4, 5, 6] as const;
type Grade = (typeof grades)[number];
const maximum = 100000;

export function Wholesale() {
  const [type, setType] = useState<Kind>("raw");
  const [quality, setQuality] = useState<Quality>("Normal");
  const [suta, setSuta] = useState<Grade>(5);
  const [flavour, setFlavour] = useState("Mixed flavours");
  const [quantities, setQuantities] = useState({ raw: "50", roasted: "300" });
  const [quote, setQuote] = useState(false);
  const quantityInput = useRef<HTMLInputElement>(null);
  const raw = type === "raw";
  const minimum = bulkMinimum[type];
  const unit = raw ? "kg" : "jars";
  const rate = raw ? bulkRates[quality][suta] : roastedRate;
  const quantity = Number(quantities[type]);
  const valid =
    Number.isInteger(quantity) && quantity >= minimum && quantity <= maximum;
  const product = productById.get(raw ? "makhana-250g" : flavours[0].id)!;
  const description = raw
    ? `${quality} raw makhana · ${suta} suta`
    : `Roasted makhana · ${flavour}`;
  const updateQuantity = (value: string) =>
    setQuantities((previous) => ({ ...previous, [type]: value }));

  function sendQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const phone = String(form.get("phone") || "");
    const quantity = Number(form.get("quantity"));
    if (
      !name ||
      !Number.isInteger(quantity) ||
      quantity < minimum ||
      quantity > maximum
    )
      return;
    const selection = raw ? { type, quality, suta } : { type, flavour };
    const text = [
      "Hello Zirut Harvest, I would like a bulk quote.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Product: ${description}`,
      `Quantity: ${quantity} ${unit}`,
      `Estimated total: ${formatMoney(rate * quantity)} (GST included, transport extra)`,
    ].join("\n");
    window.open(
      whatsapp + "?text=" + encodeURIComponent(text),
      "_blank",
      "noopener,noreferrer",
    );
    void fetch("/api/wholesale", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        reference: crypto.randomUUID(),
        name,
        phone,
        quantity,
        notes: "",
        selection,
      }),
    }).catch(() => {});
    setQuote(false);
  }

  return (
    <section id="journey" aria-labelledby="bulk-order-title">
      <div className="wrap">
        <div className="bulk-order-layout">
          <div className="bulk-gallery">
            <div
              className="bulk-thumbnails"
              role="group"
              aria-label="Bulk product images"
            >
              <button
                className="bulk-thumb"
                type="button"
                aria-pressed={raw}
                aria-label="Select raw makhana"
                onClick={() => setType("raw")}
              >
                <span>Raw</span>
              </button>
              <button
                className="bulk-thumb"
                type="button"
                aria-pressed={!raw}
                aria-label="Select roasted makhana"
                onClick={() => setType("roasted")}
              >
                <span>Roasted</span>
              </button>
            </div>
            <div className="bulk-photo-stage">
              <span className="bulk-origin-badge">Zirut Harvest · Bihar</span>
              <div id="bulk-order-photo">
                <ProductImage
                  product={product}
                  sizes="(max-width: 760px) 80vw, 430px"
                />
              </div>
              <span className="bulk-photo-caption">
                Product shown for reference · bulk packaging confirmed with your
                quote
              </span>
            </div>
          </div>
          <div className="bulk-order-panel">
            <div className="eyebrow">Wholesale &amp; partnerships</div>
            <h2 id="bulk-order-title">
              Bulk {raw ? "raw" : "roasted"} makhana
            </h2>
            <div className="bulk-moq" aria-live="polite">
              <strong>
                MOQ: {minimum} {unit}
              </strong>
              <span>Minimum order quantity</span>
            </div>
            <p className="bulk-pricing-note">
              {raw
                ? `${quality} raw makhana · ${formatMoney(rate)}/kg for ${suta} suta.`
                : `Roasted makhana · ${formatMoney(rate)}/jar for any flavour.`}
            </p>
            <div className="bulk-estimate" aria-live="polite">
              <span>Total including GST</span>
              <strong>
                {valid
                  ? formatMoney(rate * quantity)
                  : "Enter a valid quantity"}
              </strong>
              <small>
                GST is included in all bulk prices. Transport charges are extra.
              </small>
            </div>
            <span className="bulk-option-label" id="bulk-type-label">
              Select product
            </span>
            <div
              className="bulk-choice-grid"
              role="group"
              aria-labelledby="bulk-type-label"
            >
              <button
                className="bulk-choice"
                type="button"
                aria-pressed={raw}
                onClick={() => setType("raw")}
              >
                Raw makhana<small>Minimum {bulkMinimum.raw} kg</small>
              </button>
              <button
                className="bulk-choice"
                type="button"
                aria-pressed={!raw}
                onClick={() => setType("roasted")}
              >
                Roasted makhana
                <small>
                  {formatMoney(roastedRate)}/jar · minimum {bulkMinimum.roasted}{" "}
                  jars
                </small>
              </button>
            </div>
            {raw ? (
              <div id="bulk-raw-options">
                <span className="bulk-option-label" id="bulk-quality-label">
                  Quality category
                </span>
                <div
                  className="bulk-choice-grid"
                  role="group"
                  aria-labelledby="bulk-quality-label"
                >
                  {(["Normal", "Handpicked"] as const).map((option) => (
                    <button
                      key={option}
                      className="bulk-choice"
                      type="button"
                      aria-pressed={quality === option}
                      onClick={() => setQuality(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                <span className="bulk-option-label" id="bulk-suta-label">
                  Nut size (suta)
                </span>
                <div
                  className="bulk-choice-grid suta"
                  role="group"
                  aria-labelledby="bulk-suta-label"
                >
                  {grades.map((grade) => (
                    <button
                      key={grade}
                      className="bulk-choice"
                      type="button"
                      aria-pressed={suta === grade}
                      onClick={() => setSuta(grade)}
                    >
                      {grade} suta
                      <small>{formatMoney(bulkRates[quality][grade])}/kg</small>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div id="bulk-roasted-options">
                <label
                  className="bulk-option-label"
                  htmlFor="bulk-order-flavour"
                >
                  Choose flavours
                </label>
                <select
                  className="bulk-flavour-select"
                  id="bulk-order-flavour"
                  value={flavour}
                  onChange={(event) => setFlavour(event.target.value)}
                >
                  <option>Mixed flavours</option>
                  {flavours.map((option) => (
                    <option key={option.id}>{option.name}</option>
                  ))}
                </select>
                <p className="bulk-quantity-help">
                  Tell us your preferred flavour mix when requesting your quote.
                </p>
              </div>
            )}
            <label className="bulk-option-label" htmlFor="bulk-order-quantity">
              Order quantity
            </label>
            <div className="bulk-stepper">
              <button
                type="button"
                aria-label="Decrease bulk order quantity"
                onClick={() =>
                  updateQuantity(String(Math.max(minimum, quantity - 1)))
                }
              >
                −
              </button>
              <div className="bulk-quantity-center">
                <input
                  id="bulk-order-quantity"
                  ref={quantityInput}
                  type="number"
                  min={minimum}
                  max={maximum}
                  step={1}
                  required
                  value={quantities[type]}
                  onChange={(event) => updateQuantity(event.target.value)}
                  aria-describedby="bulk-order-help bulk-order-unit"
                />
                <span id="bulk-order-unit">{unit}</span>
              </div>
              <button
                type="button"
                aria-label="Increase bulk order quantity"
                onClick={() =>
                  updateQuantity(
                    String(Math.min(maximum, Math.max(minimum, quantity + 1))),
                  )
                }
              >
                +
              </button>
            </div>
            <p className="bulk-quantity-help" id="bulk-order-help">
              Minimum order: {minimum} {unit} of {raw ? "raw" : "roasted"}{" "}
              makhana.
            </p>
            <button
              className="btn bulk-quote-button"
              type="button"
              onClick={() => {
                if (quantityInput.current?.reportValidity()) setQuote(true);
              }}
            >
              Get quote <span aria-hidden="true">↗</span>
            </button>
            <div
              className="bulk-partners"
              aria-labelledby="bulk-partners-title"
            >
              <h3 id="bulk-partners-title">Our bulk enquiry partners</h3>
              <p>
                You can also connect with Zirut Harvest through our partner
                platforms.
              </p>
              <div className="bulk-partner-links">
                <a
                  className="bulk-partner-link indiamart"
                  href="https://www.indiamart.com/zirutharvest-motihari/profile.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>IndiaMART</strong>
                    <small>Bulk orders &amp; enquiries</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  className="bulk-partner-link getdistributors"
                  href="https://www.getdistributors.com/distributors/zirut-harvest-282049/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    <strong>GetDistributors</strong>
                    <small>Distribution opportunities</small>
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <p className="bulk-logistics">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 5h12v13H2zM14 10h4l4 5v3h-8" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
              <span>
                <strong>Pan-India bulk enquiries</strong>
                <br />
                GST included. Transport charges extra. Packaging and
                availability confirmed with your quote.
              </span>
            </p>
          </div>
        </div>
      </div>
      {quote && (
        <Dialog
          id="bulk-quote-dialog"
          title="Bulk quote"
          onClose={() => setQuote(false)}
          heading={
            <div className="bulk-quote-header">
              <span className="bulk-quote-icon">
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path d="M27 15a12 12 0 0 1-16 11l-7 2 2-7A12 12 0 1 1 27 15Z" />
                </svg>
              </span>
              <div>
                <h2 id="bulk-quote-dialog-title">Bulk quote</h2>
                <p>Direct support</p>
              </div>
              <button
                className="bulk-quote-close"
                type="button"
                aria-label="Close bulk quote"
                onClick={() => setQuote(false)}
              >
                ×
              </button>
            </div>
          }
        >
          <form id="bulk-form" onSubmit={sendQuote}>
            <div className="bulk-popup-context">
              <strong>{description}</strong>
              <span>
                {formatMoney(rate)}/{raw ? "kg" : "jar"}
              </span>
            </div>
            <label className="bulk-popup-field">
              Full name
              <input
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                placeholder="Your Name"
              />
            </label>
            <label className="bulk-popup-field">
              Phone number
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10 Digit Number"
              />
            </label>
            <label className="bulk-popup-field">
              Required quantity ({unit})
              <input
                name="quantity"
                type="number"
                min={minimum}
                max={maximum}
                step={1}
                required
                defaultValue={quantity}
                aria-describedby="bulk-quote-quantity-help"
              />
              <span id="bulk-quote-quantity-help">
                Minimum {minimum} {unit}
              </span>
            </label>
            <button className="bulk-popup-submit" type="submit">
              Send enquiry
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m21 3-7 18-4-7-7-4 18-7ZM10 14 21 3" />
              </svg>
            </button>
            <p className="bulk-popup-note" id="bulk-quote-note">
              GST included. Transport charges extra.
              <br />
              Opens WhatsApp for you to review and send your enquiry.
            </p>
          </form>
        </Dialog>
      )}
    </section>
  );
}
