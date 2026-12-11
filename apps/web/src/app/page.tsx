import { Artwork } from "@/components/sections/Artwork";
import { Brand } from "@/components/sections/Brand";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Instagram } from "@/components/sections/Instagram";
import { OurStory } from "@/components/sections/OurStory";
import { WhyMakhana } from "@/components/sections/WhyMakhana";
import { WhyZirut } from "@/components/sections/WhyZirut";
import { Wholesale } from "@/components/sections/wholesale";
import { Header } from "@/components/site-controls";
import { Assortment } from "@/components/store/assortment";
import { Catalogue } from "@/components/store/catalogue";
import { StoreProvider } from "@/components/store/store";
import { siteUrl } from "@/lib/config";

function SectionRibbon({ colour }: { colour: "madder" | "leaf" }) {
  return (
    <div
      className="band section-ribbon"
      data-ribbon={colour}
      aria-hidden="true"
    >
      <svg width="100%" height="44" focusable="false">
        <rect width="100%" height="44" fill="url(#mithila-section-pattern)" />
      </svg>
    </div>
  );
}

export default function Home() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Zirut Harvest",
    url: siteUrl().href,
    logo: new URL("/images/brand.webp", siteUrl()).href,
    email: "zirut20@gmail.com",
    telephone: "+917618336609",
    sameAs: ["https://www.instagram.com/zirut_harvest/"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kulsum Market, Bairganiya Road",
      addressLocality: "Dhaka, East Champaran",
      addressRegion: "Bihar",
      postalCode: "845418",
      addressCountry: "IN",
    },
  };
  return (
    <StoreProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
        }}
      />
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Artwork />
      <Header brand={<Brand />} />
      <main id="top">
        <Hero />
        <SectionRibbon colour="madder" />
        <Catalogue />
        <SectionRibbon colour="leaf" />
        <Assortment />
        <SectionRibbon colour="madder" />
        <WhyMakhana />
        <SectionRibbon colour="leaf" />
        <OurStory />
        <SectionRibbon colour="madder" />
        <Instagram />
        <SectionRibbon colour="leaf" />
        <Wholesale />
        <SectionRibbon colour="madder" />
        <WhyZirut />
        <SectionRibbon colour="leaf" />
        <Contact />
      </main>
      <Footer />
    </StoreProvider>
  );
}
