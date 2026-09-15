import { createFileRoute } from "@tanstack/react-router";
import { Section, Eyebrow } from "@/components/site/primitives";
import { CTABand } from "@/components/site/CTABand";
import heroImg from "@/assets/service-wedding.jpg";
import { Star } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Cherish Photography, 4.9★ across 116 reviews" },
      { name: "description", content: "What couples and families across Bengaluru say about working with Cherish Photography." },
      { property: "og:title", content: "Reviews — Cherish Photography" },
      { property: "og:description", content: "5.0 stars across 116 Google reviews." },
      { property: "og:image", content: heroImg },
      { property: "og:url", content: "/reviews" },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsPage,
});

type Review = {
  n: string;
  info: string;
  date: string;
  q: string;
  reply?: string;
};

const reviews: Review[] = [
  {
    n: "Kritika Anand",
    info: "Local Guide · 29 reviews · 3 photos",
    date: "7 months ago",
    q: "Thank you so much for the beautiful photos and video of our home and the beautiful areas of the society!! You captured every detail perfectly and made the space look truly stunning. Your professionalism, creativity, and eye for detail … More",
    reply: "Thank you so much Ma'am, for sharing your experience with us..."
  },
  {
    n: "Kiran Chandrasekhar",
    info: "Local Guide · 15 reviews · 9 photos",
    date: "a year ago",
    q: "Had the best experience with Cherish Photography! They handled our engagement, pre-wedding, and wedding shoots — and absolutely killed it. Every photo is Insta-worthy, and the albums look super premium. Loved their vibe, attention to … More",
    reply: "Sir, We really appreciate you being a customer and helping to share the word about us.We hope to see you again soon.. Thank You..."
  },
  {
    n: "Tirumala sharma",
    info: "Local Guide · 17 reviews · 6 photos",
    date: "6 months ago",
    q: "Cherish Photography truly lived up to their name. They covered our naming ceremony and housewarming with great care, patience, and professionalism. Every important moment was captured beautifully without making the events feel staged. The … More",
    reply: "Sir, We're so glad to hear that you were satisfied with our service, our team is committed to delivering high-quality service, and your feedback is a great encouragement to us. We look forward to serving you again!\""
  },
  {
    n: "Uday Chander",
    info: "12 reviews",
    date: "6 months ago",
    q: "I hired Cherish Photography twice, they did a excellent job for my daughters Half Saree celebration and also i did a Headshot and couple photoshoot at there Studio I am completely satisfied with there work and professionalism, I can definitely recommend them for any type of Photoshoot.",
    reply: "Thank you so much Sir, for sharing your experience with us. Our team is committed to delivering high-quality service, and your feedback is a great encouragement to us. We look forward to serving you again!\""
  },
  {
    n: "Ruksana khanum",
    info: "Local Guide · 14 reviews · 1 photo",
    date: "8 months ago",
    q: "Cherish photography did an amazing job on our mehndi shoot. The photos are vibrant, beautifully composed, and perfectly captured the fun and emotional atmosphere of the event. … More",
    reply: "Thank you so much Ma'am, for sharing your experience with us..."
  },
  {
    n: "S.M Shruthi",
    info: "Local Guide · 28 reviews · 30 photos",
    date: "7 months ago",
    q: "We had a good experience with cherish photography. The photographers were creative, and the editing and everything for the album turned out to be great as well. They patiently listened to our customisation too. Overall great experience!",
    reply: "Ma'am Our goal is to deliver 5 star service, and we'll continue to work on making your future experiences even better. If there's anything we can do to improve, please don't hesitate to let us know how we can help! Thanks again for your rating and review,"
  },
  {
    n: "Narasimha Murthy G",
    info: "Local Guide · 15 reviews · 1 photo",
    date: "a year ago",
    q: "We had a wonderful experience with Cherish Photography! The team was extremely humble and accommodating, patiently listening to all our requests and ensuring every detail was taken care of. The quality of the photos, videos, and editing was … More",
    reply: "Sir, Thank you so much for sharing your experience with us. We hope to see you again soon.."
  },
  {
    n: "Pankaj Panchal",
    info: "Local Guide · 11 reviews · 2 photos",
    date: "a month ago",
    q: "Really great work By cherish photography they've delivered more than expected. Would recommend to every function.",
    reply: "Thank you so much Sir, for sharing your experience with us. Our team is committed to delivering high-quality service, and your feedback is a great encouragement to us. We look forward to serving you again!\""
  },
  {
    n: "Saurav Gupta",
    info: "Local Guide · 19 reviews · 27 photos",
    date: "10 months ago",
    q: "I chose Cherish Photography for my twins’ birthday, and the experience was fantastic! Raju’s professionalism and attention to detail were top-notch, and he made the entire process seamless. The photo quality was excellent, and the album turned out beautifully. Highly recommended!",
    reply: "Thank you so much Sir, for sharing your experience with us. We hope to see you again soon.."
  },
  {
    n: "Sunil sonu",
    info: "5 reviews · 6 photos",
    date: "6 months ago",
    q: "I just wanted to say a huge thank you for the amazing photos and for album . The pictures turned out even better than I imagined — the colors and moments you captured felt so real and beautiful. Looking forward to working with you again!”",
    reply: "Sir, Thank you so much for sharing your experience with us. We hope to see you again soon..."
  },
  {
    n: "Sumesh iyer",
    info: "Local Guide · 13 reviews · 21 photos",
    date: "a year ago",
    q: "Cherish photography team has done a brilliant job in capturing every beautiful moment of our function. The final outcome of the video and photos has come out well. I would definitely recommend them for their professional, good photography experience.",
    reply: "Thank you so much Sir, for sharing your experience with us. We hope to see you again soon.."
  },
  {
    n: "Sharath Kumar",
    info: "4 reviews",
    date: "a year ago",
    q: "I couldn't be happier with my experience at Cherish Photography! From start to finish, the team was professional, attentive, and truly passionate about capturing our special moments. They went above and beyond to make sure every detail was … More",
    reply: " Sir, We're delighted to have exceeded your expectations! Can't wait to welcome you back for more amazing moments. Thank you sir.."
  },
  {
    n: "Karguvel Rajan RamaChandran",
    info: "Local Guide · 40 reviews · 2 photos",
    date: "a year ago",
    q: "We recently had the pleasure of working with Cherish Photography for our daughter's first birthday party, and we couldn't be more satisfied with the experience. Each image beautifully reflected the joy and excitement of the day, preserving … More",
    reply: "Your words truly make our hearts swell with joy! It was such a delight to capture your daughter's first birthday, and we're thrilled to hear the photos bring the happiness of that special day to life for you. We're excited about the … More"
  },
  {
    n: "manjunatha s",
    info: "5 reviews",
    date: "a year ago",
    q: "Cherish Photography truly excels in capturing beautiful, timeless moments. Whether it's a wedding, family portrait, or special event, they make each shoot personal and unique. The photographers are skilled at bringing out natural emotions … More",
    reply: "Sir, Thank you so much for your kind words! We truly appreciate your positive review, and it was a pleasure to have you as a customer. We look forward to seeing you again soon."
  },
  {
    n: "rswathi shree",
    info: "Local Guide · 21 reviews",
    date: "a year ago",
    q: "We’ve been trusting Cherish Photography with all our photography and videography needs for the past 4 years, and they’ve never failed to impress us. Every event we’ve had has been beautifully captured with perfect attention to detail. Their … More",
    reply: "Ma'am, thank you sooo much for your appreciation. It means a lot."
  },
  {
    n: "Vikramaditya Varma Sakhineti",
    info: "4 reviews",
    date: "a year ago",
    q: "Working with you was a joy beyond words. Your gentle direction, creative vision, and genuine warmth made our post-wedding shoot a beautiful experience in itself. … More",
    reply: "Sir, We really appreciate you being a customer and helping to share the word about us. We’re here for you anytime.Thank You..."
  },
  {
    n: "Anupam Das",
    info: "Local Guide · 24 reviews",
    date: "a year ago",
    q: "We have involved Mr. Narasimha Raju, Cherish Photography for photography of our family event. We are happy with his professional approach and artistic sense. His cameras and supporting equipments are up to date and meets our minutest … More",
    reply: "Thank you so much Sir, for sharing your experience with us. We hope to see you again soon.."
  },
  {
    n: "Prajna Pericherla",
    info: "1 review",
    date: "a year ago",
    q: "Thank you for the most stunning post-wedding shoot! You turned simple moments into beautiful memories we’ll cherish for a lifetime. Your work is soulful, artistic, and filled with emotion. So grateful for your incredible talent and kind spirit.",
    reply: "Ma'am, thank you so much for your appreciation. It means a lot."
  },
  {
    n: "Shwetha Hadrian",
    info: "3 reviews",
    date: "a month ago",
    q: "Highly satisfied with the work both photos and album have come out really good. Thank you,"
  }
];

function ReviewsPage() {
  return (
    <>
      <section className="pt-40 pb-16 lg:pt-52 lg:pb-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Eyebrow>Reviews</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] md:text-7xl">
            <em className="italic text-primary">4.9</em> stars, across <em className="italic">116</em> reviews.
          </h1>
          <div className="mt-12 flex flex-wrap items-center gap-8 border-y border-border py-8">
            <div className="flex items-center gap-2 text-primary">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} fill="currentColor" size={18} />)}
            </div>
            <p className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Google · WeddingWire · Justdial</p>
          </div>
        </div>
      </section>

      <Section className="!pt-0">
        <div className="columns-1 gap-8 md:columns-2 lg:columns-3">
          {reviews.map((r, i) => (
            <figure key={i} className="mb-8 break-inside-avoid border border-border bg-card p-8 flex flex-col rounded-lg">
              <div className="flex items-center gap-1 text-primary">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" className="text-primary" />
                ))}
              </div>
              <blockquote className="mt-5 font-display text-xl italic leading-snug">"{r.q}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4 text-xs flex flex-col gap-1">
                <span className="font-semibold text-sm text-foreground">{r.n}</span>
                <span className="text-muted-foreground">{r.info} · {r.date}</span>
              </figcaption>
              {r.reply && (
                <div className="mt-4 border-l-2 border-primary/20 bg-muted/30 pl-4 py-2 text-xs">
                  <p className="font-medium text-foreground/80">Response from the owner</p>
                  <p className="mt-1 text-muted-foreground italic">"{r.reply}"</p>
                </div>
              )}
            </figure>
          ))}
        </div>
      </Section>

      <CTABand title="Read our story, then come write yours." />
    </>
  );
}
