import Image from "next/image";

export function Hero() {
  return (
    <>
      <div className={"wrap"}>
        <div className={"hero"}>
          <div className={"hero-pond"} aria-hidden={"true"}>
            <svg
              viewBox={"0 0 1120 570"}
              focusable={"false"}
              xmlns={"http://www.w3.org/2000/svg"}
            >
              <defs>
                <linearGradient
                  id={"hero-pond-wash"}
                  x1={"0"}
                  y1={"0"}
                  x2={"0"}
                  y2={"1"}
                >
                  <stop offset={"0"} stopColor={"#70b9ae"} stopOpacity={"0"} />
                  <stop
                    offset={"1"}
                    stopColor={"#70b9ae"}
                    stopOpacity={".18"}
                  />
                </linearGradient>
                <linearGradient
                  id={"hero-petal"}
                  x1={"0"}
                  y1={"1"}
                  x2={"0"}
                  y2={"0"}
                >
                  <stop stopColor={"#bd6672"} />
                  <stop offset={".65"} stopColor={"#edb7b7"} />
                  <stop offset={"1"} stopColor={"#fff2e5"} />
                </linearGradient>
                <linearGradient
                  id={"hero-lily-pad"}
                  x1={"0"}
                  y1={"0"}
                  x2={"1"}
                  y2={"1"}
                >
                  <stop stopColor={"#6f9e65"} />
                  <stop offset={"1"} stopColor={"#285b42"} />
                </linearGradient>
                <g id={"hero-lotus-flower"}>
                  <path
                    d={"M0 0C-35-4-54-24-49-43C-26-42-9-26 0 0Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <path
                    d={"M0 0C35-4 54-24 49-43C26-42 9-26 0 0Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <path
                    d={"M0-2C-26-17-30-43-20-66C-1-53 7-26 0-2Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <path
                    d={"M0-2C26-17 30-43 20-66C1-53-7-26 0-2Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <path
                    d={"M0-3C-16-22-17-48 0-79C17-48 16-22 0-3Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <path
                    d={"M-37-17Q0-30 37-17Q14 8 0 2Q-14 8-37-17Z"}
                    fill={"url(#hero-petal)"}
                    stroke={"#bd7a80"}
                    strokeWidth={"1"}
                  />
                  <ellipse
                    cx={"0"}
                    cy={"-8"}
                    rx={"10"}
                    ry={"4"}
                    fill={"#e3b34e"}
                  />
                </g>
              </defs>
              <path
                d={"M430 440Q610 398 785 430T1120 415V570H400Z"}
                fill={"url(#hero-pond-wash)"}
              />
              <g fill={"none"} stroke={"var(--leaf)"} strokeWidth={"1.3"}>
                <g className={"pond-waterline"}>
                  <path
                    d={
                      "M535 469Q610 455 680 466M750 446Q855 433 957 445M963 497Q1041 486 1118 495M474 528Q563 516 655 527M738 553Q846 542 937 552"
                    }
                  />
                </g>
                <g className={"pond-ripple"}>
                  <ellipse cx={"854"} cy={"483"} rx={"170"} ry={"22"} />
                  <ellipse cx={"854"} cy={"483"} rx={"130"} ry={"14"} />
                </g>
                <g className={"pond-ripple delay"}>
                  <ellipse cx={"997"} cy={"530"} rx={"100"} ry={"13"} />
                  <ellipse cx={"640"} cy={"506"} rx={"91"} ry={"12"} />
                </g>
              </g>
              <g opacity={".83"}>
                <path
                  d={
                    "M1016 535C971 511 937 520 943 537C950 558 1002 562 1038 541L1005 536Z"
                  }
                  fill={"url(#hero-lily-pad)"}
                />
                <path
                  d={"M1006 537L959 533M1006 537L976 548M1006 537L1018 550"}
                  fill={"none"}
                  stroke={"#b0c58a"}
                  strokeWidth={"1"}
                  opacity={".55"}
                />
                <path
                  d={
                    "M674 516C643 493 606 497 607 513C612 531 652 539 688 521L660 515Z"
                  }
                  fill={"url(#hero-lily-pad)"}
                />
                <path
                  d={"M660 515L620 509M660 515L637 528"}
                  fill={"none"}
                  stroke={"#b0c58a"}
                  strokeWidth={"1"}
                  opacity={".55"}
                />
              </g>
              <g transform={"translate(1033 523)"}>
                <g className={"pond-bloom"}>
                  <path
                    d={"M0 0Q-4 11-2 18"}
                    fill={"none"}
                    stroke={"var(--leaf)"}
                    strokeWidth={"2"}
                  />
                  <use href={"#hero-lotus-flower"} />
                </g>
              </g>
              <g transform={"translate(647 506) scale(.65)"}>
                <g className={"pond-bloom second"}>
                  <use href={"#hero-lotus-flower"} />
                </g>
              </g>
              <g
                fill={"none"}
                stroke={"var(--leaf)"}
                strokeWidth={"1.1"}
                opacity={".28"}
              >
                <ellipse cx={"1033"} cy={"543"} rx={"75"} ry={"8"} />
                <ellipse cx={"647"} cy={"521"} rx={"56"} ry={"6"} />
              </g>
            </svg>
          </div>
          <div>
            <h1>
              Pond-grown makhana, <span>packed with Mithila care.</span>
            </h1>
            <p className={"lead"}>
              Zirut Harvest brings you crunchy, hand-sorted fox nuts from Bihar.
              Light enough for a daily snack, rich enough for a festival thali.
            </p>
            <div className={"cta"}>
              <a className={"btn"} href={"#shop"}>
                Shop the harvest
              </a>
              <a className={"btn ghost"} href={"#story"}>
                Read our story
              </a>
            </div>
            <ul className={"facts"}>
              <li>
                <b>Grown in Bihar</b>Makhana country
              </li>
              <li>
                <b>Sorted by grade</b>Whole, popped, crisp
              </li>
              <li>
                <b>Sealed fresh</b>Zipper packs, 250 g to 1 kg
              </li>
            </ul>
          </div>
          <div className={"hero-packet-stage"}>
            <Image
              className={"hero-packet"}
              alt={"Zirut Harvest Makhana 100 g packet"}
              preload
              sizes="(max-width: 540px) 44vw, (max-width: 900px) 30vw, 360px"
              src="/images/hero-packet.webp"
              width={760}
              height={901}
            />
          </div>
          <div className={"medal"}>
            <svg
              viewBox={"0 0 400 400"}
              aria-hidden={"true"}
              focusable={"false"}
            >
              <circle
                cx={"200"}
                cy={"200"}
                r={"190"}
                fill={"var(--turmeric)"}
                opacity={".22"}
              />
              <g className={"spin"} style={{ color: "var(--madder)" }}>
                <circle
                  cx={"200"}
                  cy={"200"}
                  r={"182"}
                  fill={"none"}
                  stroke={"currentColor"}
                  strokeWidth={"3"}
                  strokeDasharray={"2 9"}
                  strokeLinecap={"round"}
                />
                <g
                  id={"rays"}
                  stroke={"currentColor"}
                  strokeWidth={"3"}
                  strokeLinecap={"round"}
                >
                  <path
                    d={
                      "M200 6v26M200 368v26M6 200h26M368 200h26M63 63l18 18M319 319l18 18M63 337l18-18M319 81l18-18"
                    }
                  />
                </g>
                <use
                  href={"#lotus"}
                  x={"175"}
                  y={"22"}
                  width={"50"}
                  height={"50"}
                  style={{ color: "var(--leaf)" }}
                />
                <use
                  href={"#lotus"}
                  x={"175"}
                  y={"328"}
                  width={"50"}
                  height={"50"}
                  transform={"rotate(180 200 353)"}
                  style={{ color: "var(--leaf)" }}
                />
                <use
                  href={"#lotus"}
                  x={"10"}
                  y={"160"}
                  width={"70"}
                  height={"70"}
                  transform={"rotate(-90 45 195)"}
                />
                <use
                  href={"#lotus"}
                  x={"320"}
                  y={"170"}
                  width={"70"}
                  height={"70"}
                  transform={"rotate(90 355 205)"}
                />
              </g>
              <circle
                cx={"200"}
                cy={"200"}
                r={"132"}
                fill={"var(--bg)"}
                stroke={"var(--leaf)"}
                strokeWidth={"4"}
              />
              <circle
                cx={"200"}
                cy={"200"}
                r={"120"}
                fill={"none"}
                stroke={"var(--turmeric)"}
                strokeWidth={"2"}
                strokeDasharray={"1 8"}
                strokeLinecap={"round"}
              />

              <image
                href={"/images/hero-bowl.webp"}
                x={"82"}
                y={"82"}
                width={"236"}
                height={"236"}
                preserveAspectRatio={"xMidYMid meet"}
              />
            </svg>
          </div>
        </div>
      </div>
      <div className={"wrap trust"}>
        <div>
          <svg
            width={"34"}
            height={"34"}
            style={{ color: "var(--leaf)" }}
            aria-hidden={"true"}
          >
            <use href={"#lotus"} width={"34"} height={"34"} />
          </svg>
          Grown in Bihar
        </div>
        <div>
          <svg
            width={"34"}
            height={"34"}
            style={{ color: "var(--turmeric)" }}
            aria-hidden={"true"}
          >
            <use href={"#lotus"} width={"34"} height={"34"} />
          </svg>
          Hand-sorted by grade
        </div>
        <div>
          <svg
            width={"34"}
            height={"34"}
            style={{ color: "var(--madder)" }}
            aria-hidden={"true"}
          >
            <use href={"#lotus"} width={"34"} height={"34"} />
          </svg>
          Sealed zip pouches
        </div>
        <div>
          <svg
            width={"34"}
            height={"34"}
            style={{ color: "var(--leaf)" }}
            aria-hidden={"true"}
          >
            <use href={"#lotus"} width={"34"} height={"34"} />
          </svg>
          Order on Amazon, Flipkart, Meesho
        </div>
      </div>
    </>
  );
}
