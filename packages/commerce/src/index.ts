import { products } from "./catalog-data";
export { products, productPolicies } from "./catalog-data";

export type Product = (typeof products)[number];
export type CartLine = { productId: string; size: string; quantity: number };
export const productById = new Map(
  products.map((product) => [product.id, product]),
);
export const currency = "INR";
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency,
  maximumFractionDigits: 0,
});
export function formatMoney(paise: number) {
  return paise % 100 === 0
    ? inr.format(paise / 100)
    : (paise / 100).toLocaleString("en-IN", { style: "currency", currency });
}

export function priceCart(lines: CartLine[]) {
  if (lines.length < 1 || lines.length > 50)
    throw new Error("Invalid cart size.");
  const used = new Set<string>();
  return lines.map((line) => {
    const product = productById.get(line.productId);
    const sku = JSON.stringify([line.productId, line.size]);
    if (
      !product?.inStock ||
      !product.sizes.includes(line.size) ||
      used.has(sku) ||
      !Number.isInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > 99
    ) {
      throw new Error("A product or quantity in this cart is unavailable.");
    }
    used.add(sku);
    return { ...line, name: product.name, unitAmount: product.pricePaise };
  });
}

export type PricedLine = ReturnType<typeof priceCart>[number];
export const flavours = [
  {
    id: "peri-peri-makhana-90g",
    name: "Peri Peri",
    note: "Spicy & fiery",
    tint: "#fae5dd",
  },
  {
    id: "pudina-makhana-90g",
    name: "Mint Pudina",
    note: "Cooling fresh mint",
    tint: "#e3f2e9",
  },
  {
    id: "cheese-makhana",
    name: "Cheese",
    note: "Rich & cheesy",
    tint: "#faf0d3",
  },
  {
    id: "sweet-chilli-makhana-90g",
    name: "Sweet Chilli",
    note: "Sweet with a kick",
    tint: "#fae3e2",
  },
  {
    id: "tomato-makhana-90g",
    name: "Tomato",
    note: "Sweet & tangy",
    tint: "#fce4df",
  },
  {
    id: "cream-onion-makhana-90g",
    name: "Cream & Onion",
    note: "Rich & creamy",
    tint: "#f4e5f1",
  },
  {
    id: "salt-pepper-makhana-90g",
    name: "Salt & Pepper",
    note: "A classic crunch",
    tint: "#e8edf4",
  },
];
export const bulkRates = {
  Normal: { 4: 50000, 5: 80000, 6: 103000 },
  Handpicked: { 4: 55000, 5: 85000, 6: 108000 },
};
export const bulkMinimum = { raw: 50, roasted: 300 };
export const roastedRate = 13000;
export const whatsapp = "https://wa.me/917618336609";
export const markets = [
  { name: "Amazon", search: "https://www.amazon.in/s?k=" },
  { name: "Flipkart", search: "https://www.flipkart.com/search?q=" },
  { name: "Meesho", search: "https://www.meesho.com/search?q=" },
];
export function marketplaceUrl(
  market: (typeof markets)[number],
  product: Product,
) {
  return market.search + encodeURIComponent("Zirut Harvest " + product.name);
}
