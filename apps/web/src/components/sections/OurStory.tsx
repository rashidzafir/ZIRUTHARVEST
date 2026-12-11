import Image from "next/image";

export function OurStory() {
  return (
    <>
      <section id={"story"}>
        <div className={"wrap story"}>
          <div className={"panel story-photo"}>
            <Image
              alt={
                "Illustration of a farmer tending a makhana pond with broad floating leaves in rural Bihar"
              }
              src="/images/farmer-story.webp"
              width={1100}
              height={825}
              sizes="(max-width: 760px) 100vw, 550px"
            />
          </div>
          <div>
            <div className={"eyebrow"}>Our story</div>
            <h2 style={{ margin: ".5rem 0 1rem" }}>
              From the ponds of Mithila to your kitchen
            </h2>
            <p>
              Makhana grows in still, shallow ponds across northern Bihar. The
              seeds are gathered by hand, dried, and popped over heat until they
              turn white and light.
            </p>
            <p>
              Zirut Harvest is based in Dhaka, East Champaran. We choose each
              lot of makhana for size and crunch, and pack it in sealed pouches
              so it reaches you fresh.
            </p>
            <p>
              The art on this site comes from Madhubani painting, the folk
              tradition of the same region: the sun for life and the lotus for
              purity.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
