/* Brand artwork and editorial content migrated from the original storefront. */
import { InstagramEmbed } from "../site-controls";
export function Instagram() {
  return (
    <section id={"instagram"} aria-labelledby={"instagram-title"}>
      <div className={"wrap"}>
        <div className={"instagram-layout"}>
          <div className={"instagram-copy"}>
            <div className={"eyebrow"}>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                aria-hidden={"true"}
              >
                <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                <circle cx={"12"} cy={"12"} r={"4"} />
                <circle
                  cx={"17.5"}
                  cy={"6.5"}
                  r={".8"}
                  fill={"currentColor"}
                  stroke={"none"}
                />
              </svg>{" "}
              Our Instagram journal
            </div>
            <h2 id={"instagram-title"}>
              A little closer
              <br />
              to the harvest.
            </h2>
            <p className={"instagram-lead"}>
              Find more from Zirut Harvest on Instagram. Explore our posts,
              discover your next favourite flavour, and be part of our growing
              community.
            </p>
            <a
              className={"instagram-profile"}
              href={"https://www.instagram.com/zirut_harvest/?hl=en"}
              target={"_blank"}
              rel={"noopener"}
            >
              <span className={"instagram-avatar"} aria-hidden={"true"}>
                ZH
              </span>
              <span>
                <strong>@zirut_harvest</strong>
                <small>Zirut Harvest · Bihar, India</small>
              </span>
            </a>
            <a
              className={"btn instagram-follow"}
              href={"https://www.instagram.com/zirut_harvest/?hl=en"}
              target={"_blank"}
              rel={"noopener"}
            >
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                aria-hidden={"true"}
              >
                <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                <circle cx={"12"} cy={"12"} r={"4"} />
                <circle
                  cx={"17.5"}
                  cy={"6.5"}
                  r={".8"}
                  fill={"currentColor"}
                  stroke={"none"}
                />
              </svg>{" "}
              Follow us on Instagram <span aria-hidden={"true"}>↗</span>
            </a>
          </div>
          <div className={"instagram-feed-frame"}>
            <div className={"instagram-feed-heading"}>
              <span>From our Instagram</span>
              <svg
                viewBox={"0 0 24 24"}
                fill={"none"}
                stroke={"currentColor"}
                strokeWidth={"1.6"}
                aria-hidden={"true"}
              >
                <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                <circle cx={"12"} cy={"12"} r={"4"} />
                <circle
                  cx={"17.5"}
                  cy={"6.5"}
                  r={".8"}
                  fill={"currentColor"}
                  stroke={"none"}
                />
              </svg>
            </div>
            <blockquote
              className={"instagram-media"}
              data-instgrm-permalink={
                "https://www.instagram.com/zirut_harvest/"
              }
              data-instgrm-version={"14"}
            >
              <div className={"instagram-embed-fallback"}>
                <svg
                  viewBox={"0 0 24 24"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"1.6"}
                  aria-hidden={"true"}
                >
                  <rect x={"3"} y={"3"} width={"18"} height={"18"} rx={"5"} />
                  <circle cx={"12"} cy={"12"} r={"4"} />
                  <circle
                    cx={"17.5"}
                    cy={"6.5"}
                    r={".8"}
                    fill={"currentColor"}
                    stroke={"none"}
                  />
                </svg>
                <strong>@zirut_harvest</strong>
                <p>Discover the latest posts from Zirut Harvest.</p>
                <a
                  className={"instagram-open"}
                  href={"https://www.instagram.com/zirut_harvest/?hl=en"}
                  target={"_blank"}
                  rel={"noopener"}
                >
                  View our posts on Instagram ↗
                </a>
              </div>
            </blockquote>
            <a
              className={"instagram-feed-link"}
              href={"https://www.instagram.com/zirut_harvest/?hl=en"}
              target={"_blank"}
              rel={"noopener"}
            >
              See all posts on @zirut_harvest ↗
            </a>
          </div>
        </div>
      </div>
      <InstagramEmbed />
    </section>
  );
}
