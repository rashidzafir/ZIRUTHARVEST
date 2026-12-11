/* Brand artwork and editorial content migrated from the original storefront. */
export function WhyZirut() {
  return (
    <>
      <section id={"choose-zirut"} aria-labelledby={"choose-zirut-title"}>
        <svg
          className={"choose-botanicals"}
          viewBox={"0 0 1600 480"}
          preserveAspectRatio={"xMidYMid slice"}
          aria-hidden={"true"}
          focusable={"false"}
        >
          <defs>
            <g id={"choose-leaf-sprig"}>
              <path
                d={
                  "M14 305C30 213 53 118 103 20M41 207C16 171 7 141 8 111M61 145C91 136 116 110 126 85M27 255C65 251 105 236 126 213"
                }
              />
              <path
                d={
                  "M103 20C77 27 64 44 67 64 84 60 100 45 103 20ZM75 74C51 78 38 96 42 118 60 111 73 95 75 74ZM58 120C30 119 14 102 8 80 32 80 50 96 58 120ZM48 165C65 145 87 138 108 143 99 165 75 174 48 165ZM35 208C12 193 1 171 5 150 26 160 38 183 35 208ZM24 255C47 229 72 225 95 233 77 255 50 262 24 255ZM82 124C108 124 124 108 130 83 107 87 89 103 82 124ZM8 110C-6 89-7 63 4 44 21 64 22 91 8 110Z"
                }
              />
              <path
                d={
                  "M103 20 68 62M75 74 43 117M8 80 58 120M48 165 108 143M5 150 35 208M24 255 95 233M82 124 130 83M4 44 8 110"
                }
                opacity={".7"}
              />
            </g>
            <g id={"choose-fan"}>
              <path
                d={
                  "M0 0C-85-8-141-57-145-119-70-120-17-64 0 0ZM0 0C85-8 141-57 145-119 70-120 17-64 0 0ZM0 0C-69-44-72-105-45-161-9-135 8-57 0 0ZM0 0C69-44 72-105 45-161 9-135-8-57 0 0Z"
                }
              />
              <path
                d={
                  "M0 0-145-119M0 0 145-119M0 0-45-161M0 0 45-161M0 0-105-110M0 0 105-110M0 0-75-105M0 0 75-105"
                }
              />
            </g>
          </defs>
          <g className={"choose-faint-art"}>
            <use
              href={"#choose-fan"}
              transform={"translate(230 100) rotate(20) scale(1.4)"}
            />
            <use
              href={"#choose-fan"}
              transform={"translate(650 65) rotate(-10) scale(1.4)"}
            />
            <use
              href={"#choose-fan"}
              transform={"translate(1160 85) rotate(15) scale(1.5)"}
            />
            <use
              href={"#choose-fan"}
              transform={"translate(1560 125) rotate(-30) scale(1.4)"}
            />
          </g>
          <g className={"choose-line-art"}>
            <use
              href={"#choose-leaf-sprig"}
              transform={"translate(-15 195) rotate(-7)"}
            />
            <use
              href={"#choose-leaf-sprig"}
              transform={"translate(5 290) rotate(20) scale(.85)"}
            />
            <use
              href={"#choose-leaf-sprig"}
              transform={"translate(1600 205) scale(-1.1 1.1)"}
            />
            <use
              href={"#choose-leaf-sprig"}
              transform={"translate(1570 305) rotate(-15) scale(-.8 .8)"}
            />
          </g>
        </svg>
        <div className={"wrap"}>
          <h2 id={"choose-zirut-title"} className={"choose-title"}>
            Why choose <em>Zirut Harvest?</em>
          </h2>
          <ul className={"choose-benefits"}>
            <li>
              <span className={"choose-icon"}>
                <svg viewBox={"0 0 40 40"} aria-hidden={"true"}>
                  <path
                    d={
                      "M9 31C1 17 15 6 33 5c1 18-6 31-20 28ZM8 34 29 12M16 25v-8M22 20h7"
                    }
                  />
                </svg>
              </span>
              <h3>Natural goodness</h3>
              <p className={"choose-caption"}>A pond-grown beginning</p>
            </li>
            <li>
              <span className={"choose-icon"}>
                <svg viewBox={"0 0 40 40"} aria-hidden={"true"}>
                  <path d={"M19 34S6 23 6 15a13 13 0 0 1 26 0c0 3-1 6-3 9"} />
                  <circle cx={"19"} cy={"15"} r={"5"} />
                  <path d={"m25 29 6-5 6 5v9H25ZM30 38v-6h3v6"} />
                </svg>
              </span>
              <h3>Sourced from Bihar</h3>
              <p className={"choose-caption"}>Rooted in Mithila</p>
            </li>
            <li>
              <span className={"choose-icon"}>
                <svg viewBox={"0 0 40 40"} aria-hidden={"true"}>
                  <path
                    d={
                      "m20 3 14 6v12c0 9-14 16-14 16S6 30 6 21V9ZM13 20l5 5 10-11"
                    }
                  />
                </svg>
              </span>
              <h3>Carefully packed</h3>
              <p className={"choose-caption"}>Sealed for freshness</p>
            </li>
            <li>
              <span className={"choose-icon"}>
                <svg viewBox={"0 0 40 40"} aria-hidden={"true"}>
                  <path
                    d={"M20 35 6 21C-3 11 10 1 20 11c10-10 23 0 14 10L20 35Z"}
                  />
                  <path
                    d={
                      "m15 16 5-5M15 16c-3 4 1 7 4 4l4-3 7 7M23 27l4 4M19 31l4 3"
                    }
                  />
                </svg>
              </span>
              <h3>Everyday snacking</h3>
              <p className={"choose-caption"}>Crunch for your moments</p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
