import Image from "next/image";

export function Brand() {
  return (
    <>
      <a className={"brand"} href={"#top"} aria-label={"Zirut Harvest home"}>
        <Image
          alt={"Zirut Harvest"}
          src="/images/brand.webp"
          width={180}
          height={207}
          sizes="(max-width: 700px) 62px, 96px"
        />
        <span className={"brand-name"}>ZIRUT HARVEST</span>
      </a>
    </>
  );
}
