/* Brand artwork and editorial content migrated from the original storefront. */
export function Artwork() {
  return (
    <>
      <svg
        width={"0"}
        height={"0"}
        style={{ position: "absolute" }}
        aria-hidden={"true"}
      >
        <defs>
          <symbol id={"lotus"} viewBox={"0 0 100 100"}>
            <g
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"3"}
              strokeLinejoin={"round"}
            >
              <path d={"M50 88C30 70 30 40 50 14C70 40 70 70 50 88Z"} />
              <path d={"M50 88C22 80 10 54 14 36C36 42 48 62 50 88Z"} />
              <path d={"M50 88C78 80 90 54 86 36C64 42 52 62 50 88Z"} />
              <path d={"M50 88C20 90 4 78 2 62C22 60 42 70 50 88Z"} />
              <path d={"M50 88C80 90 96 78 98 62C78 60 58 70 50 88Z"} />
            </g>
            <circle cx={"50"} cy={"50"} r={"4"} fill={"currentColor"} />
          </symbol>
          <pattern
            id={"mithila-section-pattern"}
            width={"160"}
            height={"44"}
            patternUnits={"userSpaceOnUse"}
          >
            <path
              d={"M0 3H160M0 41H160"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.6"}
            />
            <path
              d={"M0 7H160M0 37H160"}
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1"}
              strokeDasharray={"2 4"}
            />
            <path
              d={
                "M0 22 13 10 26 22 13 34ZM80 22 93 10 106 22 93 34ZM160 22 147 10 134 22 147 34Z"
              }
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.5"}
            />
            <path
              d={"m7 22 6-6 6 6-6 6ZM87 22l6-6 6 6-6 6ZM141 22l6-6 6 6-6 6Z"}
              fill={"#d5a24a"}
            />
            <g
              fill={"none"}
              stroke={"currentColor"}
              strokeWidth={"1.4"}
              strokeLinejoin={"round"}
            >
              <path
                d={
                  "M53 33C39 30 34 23 34 17c10 0 17 7 19 16ZM53 33C67 30 72 23 72 17c-10 0-17 7-19 16ZM53 31C43 23 45 16 53 10c8 6 10 13 0 21ZM113 22c9-12 20-12 29 0-9 12-20 12-29 0ZM113 22l-7-6v12Z"
                }
              />
              <path d={"M121 14v16M126 13v18M131 14v16"} strokeWidth={".8"} />
            </g>
            <circle cx={"136"} cy={"21"} r={"1.2"} fill={"currentColor"} />
            <circle cx={"53"} cy={"32"} r={"2"} fill={"#d5a24a"} />
          </pattern>
          <pattern
            id={"border"}
            width={"68"}
            height={"34"}
            patternUnits={"userSpaceOnUse"}
          >
            <path
              d={"M0 6H68M0 28H68"}
              stroke={"currentColor"}
              strokeWidth={"2.5"}
              fill={"none"}
            />
            <path
              d={"M0 28L17 8L34 28L51 8L68 28"}
              stroke={"currentColor"}
              strokeWidth={"2.5"}
              fill={"none"}
              strokeLinejoin={"round"}
            />
            <circle cx={"17"} cy={"21"} r={"2.2"} fill={"currentColor"} />
            <circle cx={"51"} cy={"21"} r={"2.2"} fill={"currentColor"} />
            <circle cx={"34"} cy={"16"} r={"2.2"} fill={"currentColor"} />
            <circle cx={"0"} cy={"16"} r={"2.2"} fill={"currentColor"} />
            <circle cx={"68"} cy={"16"} r={"2.2"} fill={"currentColor"} />
          </pattern>
        </defs>
      </svg>
    </>
  );
}
