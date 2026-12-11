import Image from "next/image";
import type { Product } from "@zirut/commerce";

export function ProductImage({
  product,
  sizes = "(max-width: 540px) 45vw, (max-width: 800px) 35vw, 250px",
}: {
  product: Product;
  sizes?: string;
}) {
  return (
    <Image
      {...product.image}
      className="catalogue-photo"
      alt={product.name}
      sizes={sizes}
    />
  );
}
