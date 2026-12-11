/* Brand artwork and editorial content migrated from the original storefront. */
import { SitemapButton } from "../site-controls";
export function Footer() {
  return (
    <>
      <footer>
        <b>ZIRUT HARVEST</b>Makhana &amp; makhana products from Bihar · © 2026
        Zirut Harvest
        <div className={"footer-links"}>
          <a href={"#shop"}>Products</a>
          <a href={"#journey"}>Wholesale enquiries</a>
          <a href={"tel:+917618336609"}>Call us</a>
          <a href={"mailto:zirut20@gmail.com"}>Email us</a>
          <SitemapButton />
        </div>
      </footer>
      <a
        className={"call"}
        href={"https://wa.me/917618336609"}
        target={"_blank"}
        rel={"noopener"}
      >
        Chat on WhatsApp ↗
      </a>
    </>
  );
}
