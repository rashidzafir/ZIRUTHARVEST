/* Brand artwork and editorial content migrated from the original storefront. */
import { CopyButton } from "../site-controls";
export function Contact() {
  return (
    <>
      <section id={"contact"}>
        <div className={"wrap two contact"}>
          <div>
            <div className={"eyebrow"}>Contact</div>
            <h2 style={{ margin: ".5rem 0 1rem" }}>Talk to Zirut Harvest</h2>
            <p style={{ color: "var(--muted)" }}>
              For orders, bulk enquiries and distributor partnerships.
            </p>
          </div>
          <dl>
            <div>
              <dt>Phone</dt>
              <dd>
                <span>7618336609</span>
                <CopyButton value={"7618336609"} />
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <span>zirut20@gmail.com</span>
                <CopyButton value={"zirut20@gmail.com"} />
              </dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd>
                Kulsum Market, Bairganiya Road, Dhaka, East Champaran, Bihar
                845418
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
