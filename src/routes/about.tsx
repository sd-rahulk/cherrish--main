import { createFileRoute } from "@tanstack/react-router";
import studioImg from "@/assets/detail-studio.jpg";
import { Section, Eyebrow, SectionHeading } from "@/components/site/primitives";
import { CTABand } from "@/components/site/CTABand";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Cherish Photography, Bengaluru" },
      { name: "description", content: "The story, the people, and the philosophy behind Cherish Photography in HSR Layout, Bengaluru." },
      { property: "og:title", content: "About Cherish Photography" },
      { property: "og:description", content: "An editorial studio in HSR Layout, working slowly since 2014." },
      { property: "og:image", content: "/sec-img-about.jpg" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const team = [
  {
    role: "MANAGING DIRECTOR",
    name: "G Narasimha Raju",
    bio: "G Narasimha Raju is a visionary in Photography, film & media Industry. Has 2 decades of entrepreneurship experience in IT & Photography industry working with next generation technologies. With his strength of working at levels in the industry,",
  },
  {
    role: "CREATIVE DIRECTOR",
    name: "Uday Chandu",
    bio: "Uday Chandu, film director Our expert host of capabilities to create an integrated marketing message that surrounds your prospects every step of the consumer cycle.. Every tactic — from your TV to your POS—is precisely in lock step with your branding strategy.",
  },
  {
    role: "PRO",
    name: "Ramesh Bennury",
    bio: "Ramesh Bennury, Proactively monitors and strives to maintain high levels of quality, accuracy, and process consistency in the sales organization's planning efforts. As needed, coordinates planning activities with other functions and stakeholders within the firm.",
  },
];

function AboutPage() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden bg-ink text-ivory">
        <img src="/sec-img-about.jpg" alt="Founder at work" className="absolute inset-0 h-full w-full object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/30 to-ink/70" />
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-28">
          <Eyebrow className="!text-ivory/80">About the studio</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] md:text-7xl">
            A small studio, with a long memory.
          </h1>
        </div>
      </section>

      <Section>
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Origin</Eyebrow>
            <h2 className="mt-4 font-display text-3xl leading-tight md:text-4xl">How Cherish began.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-foreground/80 lg:col-span-7 lg:col-start-6">
            <p>
              Every moment in life is special, and some events are exceptional. What we do is make obvious the uniqueness, providing you with an unrivalled experience that enhances personalization, adding style to it. As said, as we are closely associated in film making for over a decade, it is only that professional expertise from film industry that would be at your event covering every moment with their cinematographic eye.
            </p>
            <p>
              This photography and videography venture was founded by G. Narasimha Raju, highly regarded professionals in photography & Videography with decade years of experience. He felt the niche of colour and glory of the film industry missing in covering the personal events that are in fact more pompous given their importance in the real and personal lives. With uncompromised passion, he initiated Cherish Studio that brings the world of fashion to your doorstep and makes you the diva of your event. As the creative team is cherry picked from the best in the cinematography, do not be surprised when you find the team that covered the videos and still photographs at your event, is working among the top movie names including the A-list celebrities in the film industry.
            </p>
            <p>
              With Cherish Studio, you will experience the talent of freezing the special moments. Our style of photo and videography is for everyone. When we are with you, everything is in place, right from the best, state-of-art equipment, professional photographers to creative digital imaging team to create an experience that is filled with a sense of family, talent and a great vibe to match. We take care of the colors, texture and trends, in a style that it would be no less than watching a movie, but with your personalized style and tastes. Let your loved ones watch the event that is captured with our eyes, and we bet, you’ll love the results! With Cherish Studio, your frozen moments are cherished evermore, because extraordinary people deserve an extraordinary experience.
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-border bg-secondary">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <img src={studioImg} alt="Inside the studio" loading="lazy" className="aspect-[5/4] w-full object-cover" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl">
              A craft of patience, not a feed.
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              We believe photography is something you make, not something you produce. Our
              shoots are unhurried. Our edits are by hand. Our deliverables come on paper
              before they come on a screen.
            </p>
          </div>
        </div>
      </Section>

      <CTABand title="Come by the studio. Let's talk." />
    </>
  );
}
