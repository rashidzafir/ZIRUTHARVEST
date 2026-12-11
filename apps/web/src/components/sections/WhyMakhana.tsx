/* Brand artwork and editorial content migrated from the original storefront. */
export function WhyMakhana() {
  return (
    <>
      <section id={"why"} aria-labelledby={"why-title"}>
        <div className={"why-water"} aria-hidden={"true"}>
          <div className={"why-water-glow"}></div>
          <svg
            className={"why-pond-art"}
            viewBox={"0 0 1440 700"}
            preserveAspectRatio={"xMidYMax slice"}
            focusable={"false"}
          >
            <defs>
              <linearGradient id={"why-water-fill"} x2={"0"} y2={"1"}>
                <stop stopColor={"#b7d7c8"} stopOpacity={".08"} />
                <stop offset={"1"} stopColor={"#81b8a9"} stopOpacity={".45"} />
              </linearGradient>
              <linearGradient id={"why-leaf-fill"} x2={".8"} y2={"1"}>
                <stop stopColor={"#87a97a"} />
                <stop offset={"1"} stopColor={"#3d7058"} />
              </linearGradient>
              <linearGradient id={"why-petal-fill"} x2={"0"} y2={"1"}>
                <stop stopColor={"#fff2e8"} />
                <stop offset={".55"} stopColor={"#ecc1b4"} />
                <stop offset={"1"} stopColor={"#ca8c91"} />
              </linearGradient>
              <g id={"why-pad"}>
                <path
                  d={
                    "M0 0 57-38C25-70-39-59-64-23c-29 44 16 74 62 68 37-4 67-38 59-72Z"
                  }
                  fill={"url(#why-leaf-fill)"}
                  stroke={"#527c5a"}
                  strokeWidth={"1.4"}
                />
                <g
                  fill={"none"}
                  stroke={"#c0cf91"}
                  strokeWidth={"1"}
                  opacity={".62"}
                >
                  <path
                    d={
                      "M0 0-47-22M0 0-28-44M0 0 12-49M0 0 40-40M0 0 47 13M0 0 15 35M0 0-26 28M0 0-57 5"
                    }
                  />
                </g>
              </g>
              <g id={"why-lotus"}>
                <path
                  d={"M0 7C-7 31-9 57-5 83"}
                  fill={"none"}
                  stroke={"#557c59"}
                  strokeWidth={"4"}
                />
                <g
                  fill={"url(#why-petal-fill)"}
                  stroke={"#ca9290"}
                  strokeWidth={"1.1"}
                >
                  <path d={"M0 12C-55 5-64-20-65-40-29-38-6-15 0 12Z"} />
                  <path d={"M0 12C55 5 64-20 65-40 29-38 6-15 0 12Z"} />
                  <path d={"M0 12C-36-3-43-36-32-62-9-49 2-19 0 12Z"} />
                  <path d={"M0 12C36-3 43-36 32-62 9-49-2-19 0 12Z"} />
                  <path d={"M0 10C-23-10-19-42 0-77 19-42 23-10 0 10Z"} />
                  <path d={"M0 14C-28 13-45 1-49-17-25-20-9-5 0 14Z"} />
                  <path d={"M0 14C28 13 45 1 49-17 25-20 9-5 0 14Z"} />
                </g>
                <ellipse cy={"10"} rx={"12"} ry={"4"} fill={"#d3af59"} />
              </g>
            </defs>
            <path
              d={"M0 290Q220 245 430 294T865 280T1440 300V700H0Z"}
              fill={"url(#why-water-fill)"}
            />
            <g
              fill={"none"}
              stroke={"#fffaf0"}
              strokeWidth={"2"}
              opacity={".5"}
            >
              <path
                className={"why-current"}
                d={"M-40 370Q130 340 320 371T700 367T1100 375T1490 360"}
              />
              <path
                className={"why-current why-current-slow"}
                d={"M-50 510Q170 475 380 510T810 500T1210 514T1500 490"}
              />
              <path d={"M0 645Q230 608 470 638T940 632T1440 640"} />
            </g>
            <g
              className={"why-ripple"}
              transform={"translate(153 535)"}
              fill={"none"}
              stroke={"#658d7a"}
              opacity={".3"}
            >
              <ellipse rx={"160"} ry={"30"} />
              <ellipse rx={"124"} ry={"21"} />
              <ellipse rx={"86"} ry={"13"} />
            </g>
            <g
              className={"why-ripple why-ripple-second"}
              transform={"translate(1270 490)"}
              fill={"none"}
              stroke={"#658d7a"}
              opacity={".3"}
            >
              <ellipse rx={"180"} ry={"32"} />
              <ellipse rx={"133"} ry={"23"} />
              <ellipse rx={"90"} ry={"14"} />
            </g>
            <use
              href={"#why-pad"}
              transform={"translate(28 610) rotate(-18) scale(1.7)"}
            />
            <use
              href={"#why-pad"}
              transform={"translate(200 650) rotate(12) scale(1.2)"}
            />
            <use
              href={"#why-pad"}
              transform={"translate(1370 620) rotate(21) scale(1.9)"}
            />
            <use
              href={"#why-pad"}
              transform={"translate(1220 675) rotate(-14) scale(1.2)"}
            />
            <g className={"why-flower"}>
              <use
                href={"#why-lotus"}
                transform={"translate(104 506) scale(1.25)"}
              />
            </g>
            <g className={"why-flower why-flower-late"}>
              <use
                href={"#why-lotus"}
                transform={"translate(1345 510) rotate(8) scale(1.15)"}
              />
            </g>
            <use
              href={"#why-pad"}
              transform={"translate(1150 420) rotate(-15) scale(.55)"}
              opacity={".5"}
            />
          </svg>
        </div>
        <div className={"wrap why-content"}>
          <div className={"head"}>
            <div className={"eyebrow"}>Why makhana · rooted in Bihar</div>
            <h2 id={"why-title"}>
              From Bihar’s waters.
              <br />
              <span>A little everyday goodness.</span>
            </h2>
            <p>
              Grown in the ponds and waterlogged fields of Bihar, makhana brings
              the quiet richness of its home to your snack bowl. Discover a
              light crunch with deep roots.
            </p>
          </div>
          <div className={"why-natural-layout"}>
            <aside className={"why-origin"}>
              <span className={"why-origin-label"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M12 22s8-7 8-13a8 8 0 0 0-16 0c0 6 8 13 8 13Z"} />
                  <circle cx={"12"} cy={"9"} r={"3"} />
                </svg>
                Grown in Bihar, India
              </span>
              <h3>
                A harvest shaped
                <br />
                by water &amp; care.
              </h3>
              <p>
                Across northern Bihar, including the Mithila region, makhana is
                cultivated in still ponds and shallow waterlogged fields. Its
                broad floating leaves are part of the landscape that gives this
                harvest its character.
              </p>
              <p>
                The seeds of the aquatic plant <em>Euryale ferox</em> are dried,
                roasted and popped to become the familiar white fox nuts we
                love.
              </p>
              <div className={"why-origin-trail"}>
                <span>Pond-grown</span>
                <span>Carefully popped</span>
                <span>Ready for your bowl</span>
              </div>
              <a
                className={"why-source"}
                href={"https://nrcmakhana.org.in/faq/"}
                target={"_blank"}
                rel={"noopener"}
              >
                Explore makhana cultivation <span aria-hidden={"true"}>↗</span>
              </a>
            </aside>
            <div className={"why why-benefits"}>
              <div>
                <span className={"why-card-number"}>01 / The crunch</span>
                <h3>Light, crisp &amp; satisfying</h3>
                <p>
                  Popped makhana has an airy texture and a gentle crunch. Enjoy
                  a small bowl with your afternoon tea or pack it for a break in
                  your day.
                </p>
              </div>
              <div>
                <span className={"why-card-number"}>02 / From a plant</span>
                <h3>A plant-based beginning</h3>
                <p>
                  Plain makhana is a seed-based ingredient that fits vegetarian
                  kitchens. Choose your preferred oil and seasonings when
                  preparing it at home.
                </p>
              </div>
              <div>
                <span className={"why-card-number"}>03 / Your kitchen</span>
                <h3>Sweet or savoury</h3>
                <p>
                  Dry-roast for a crunchy snack, simmer in creamy kheer, or add
                  to a favourite curry. One simple ingredient, many ways to make
                  it yours.
                </p>
              </div>
              <div>
                <span className={"why-card-number"}>04 / Your flavour</span>
                <h3>Season it your way</h3>
                <p>
                  Keep it simple with salt and pepper, add a little ghee and
                  cumin, or explore our roasted flavours when you want a
                  ready-to-enjoy option.
                </p>
              </div>
              <div>
                <span className={"why-card-number"}>05 / Our traditions</span>
                <h3>At home in every occasion</h3>
                <p>
                  From everyday kitchens to festive sweets and traditional vrat
                  recipes, makhana has a familiar place in Indian food culture.
                </p>
              </div>
              <div>
                <span className={"why-card-number"}>06 / Its roots</span>
                <h3>A connection to Bihar</h3>
                <p>
                  Every bowl is a chance to discover Bihar’s aquatic farming
                  heritage and the skill behind turning a pond-grown seed into a
                  beautifully popped snack.
                </p>
              </div>
            </div>
          </div>
          <p className={"why-pond-note"}>
            <span aria-hidden={"true"}>✦</span> Rooted in the waters of Bihar.
            Made for moments of simple joy.
          </p>
        </div>
      </section>
    </>
  );
}
