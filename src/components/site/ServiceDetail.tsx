import { useState, useEffect } from "react";
import type { Service } from "@/lib/services";
import { services } from "@/lib/services";
import { Link } from "@tanstack/react-router";
import { Section, Eyebrow, SectionHeading, FadeIn } from "./primitives";
import { CTABand } from "./CTABand";
import { ServiceCard } from "./ServiceCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check, X, Camera, ChevronLeft, ChevronRight } from "lucide-react";

export function ServiceDetail({ service }: { service: Service }) {
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch('/gallery.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load gallery config');
        return res.json();
      })
      .then((data) => {
        if (data && Array.isArray(data[service.slug])) {
          setImages(data[service.slug]);
        } else {
          setImages([]);
        }
      })
      .catch((err) => {
        console.warn("Could not fetch gallery.json, using fallback", err);
        const fallbackMap: Record<string, string[]> = {
          weddings: [
            "/gallery/weddings/047A2747.JPG",
            "/gallery/weddings/047A2748.JPG",
            "/gallery/weddings/047A2749.JPG",
            "/gallery/weddings/047A2750.JPG",
            "/gallery/weddings/047A2751.JPG",
            "/gallery/weddings/047A2752.JPG",
            "/gallery/weddings/GPR_4646.JPG"
          ],
          "pre-wedding": [
            "/gallery/pre-wedding/pre-1.jpg",
            "/gallery/pre-wedding/pre-2.jpg",
            "/gallery/pre-wedding/pre-3.jpg",
            "/gallery/pre-wedding/pre-4.jpg"
          ],
          maternity: [
            "/gallery/maternity/maternity-1.jpg",
            "/gallery/maternity/maternity-2.jpg",
            "/gallery/maternity/maternity-3.jpg",
            "/gallery/maternity/maternity-4.jpg"
          ],
          newborn: [
            "/gallery/newborn/DSC00986.JPG",
            "/gallery/newborn/DSC01008.JPG",
            "/gallery/newborn/DSC01028.JPG",
            "/gallery/newborn/DSC01032.JPG",
            "/gallery/newborn/DSC01038.JPG",
            "/gallery/newborn/DSC01116.JPG",
            "/gallery/newborn/DSC01174.JPG",
            "/gallery/newborn/DSC01214.JPG",
            "/gallery/newborn/DSC01278.JPG",
            "/gallery/newborn/DSC01335.JPG",
            "/gallery/newborn/DSC01405.JPG",
            "/gallery/newborn/DSC01429.JPG",
            "/gallery/newborn/DSC01437.JPG",
            "/gallery/newborn/DSC01472.JPG",
            "/gallery/newborn/DSC01484.JPG"
          ],
          "family-portraits": [
            "/gallery/family-portraits/family-1.jpg",
            "/gallery/family-portraits/family-2.jpg",
            "/gallery/family-portraits/family-3.jpg",
            "/gallery/family-portraits/family-4.jpg"
          ],
          "corporate-headshots": [
            "/gallery/corporate-headshots/corporate-1.jpg",
            "/gallery/corporate-headshots/corporate-2.jpg",
            "/gallery/corporate-headshots/corporate-3.jpg",
            "/gallery/corporate-headshots/corporate-4.jpg"
          ],
          birthdays: [
            "/gallery/birthdays/birthday-1.png",
            "/gallery/birthdays/birthday-2.jpg",
            "/gallery/birthdays/birthday-3.jpg",
            "/gallery/birthdays/birthday-4.jpg"
          ]
        };
        setImages(fallbackMap[service.slug] || []);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [service.slug]);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
    document.body.style.overflow = "unset";
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, images.length]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[640px] w-full overflow-hidden bg-ink text-ivory">
        <img
          src={service.image}
          alt={service.name}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/20 to-ink/80" />
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-6 pb-20 lg:px-10 lg:pb-28">
          <Eyebrow className="!text-ivory/80">Cherish · {service.priceFrom}</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.98] md:text-7xl lg:text-[5.5rem]">
            {service.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-85 md:text-xl">{service.tagline}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/book"
              search={{ service: service.slug }}
              className="inline-flex items-center gap-3 bg-ivory px-8 py-4 text-xs uppercase tracking-[0.25em] text-ink hover:bg-primary hover:text-primary-foreground"
            >
              Book this service
            </Link>
            <a
              href="#gallery"
              className="inline-flex items-center gap-3 border border-ivory/60 px-8 py-4 text-xs uppercase tracking-[0.25em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-ink"
            >
              View Gallery
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>The work</Eyebrow>
            <p className="mt-4 font-display text-3xl leading-tight md:text-4xl">An honest portrait of {service.name.toLowerCase()}.</p>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6">
            {service.overview.map((p, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <p className="text-lg leading-relaxed text-foreground/80">{p}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* Gallery Section */}
      <section id="gallery" className="scroll-mt-20 border-t border-border bg-background py-20 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Eyebrow>The Gallery</Eyebrow>
          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl leading-tight md:text-5xl">
                Recent {service.name.toLowerCase()} work.
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                A selection of authentic, unposed moments captured during our {service.name.toLowerCase()} sessions in Bengaluru.
              </p>
            </div>
            {images.length > 0 && (
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-sans font-medium text-[0.7rem]">
                {images.length} photographs
              </p>
            )}
          </div>

          {loading ? (
            <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="aspect-[3/2] animate-pulse bg-muted rounded-sm" />
              ))}
            </div>
          ) : images.length === 0 ? (
            <div className="mt-16 text-center border border-dashed border-border py-12 rounded-lg">
              <Camera className="mx-auto text-muted-foreground mb-4" size={32} />
              <p className="text-muted-foreground font-display text-lg">No photos in this gallery yet.</p>
            </div>
          ) : (
            <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => openLightbox(idx)}
                  className="group relative aspect-[3/2] overflow-hidden bg-muted cursor-pointer rounded-sm border border-border/10 shadow-sm transition-all duration-300 hover:shadow-md"
                >
                  <img
                    src={img}
                    alt={`${service.name} gallery image ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-center justify-center">
                    <div className="bg-ivory/95 p-3 rounded-full text-ink shadow-lg scale-90 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <Camera size={18} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Included + Pricing */}
      <Section className="border-y border-border bg-card">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>What's included</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Every detail, considered.</h2>
            <ul className="mt-10 space-y-5">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-4 border-b border-border pb-5">
                  <Camera className="mt-1 shrink-0 text-primary" size={18} />
                  <span className="text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Pricing & duration</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Choose your session.</h2>
            <div className="mt-10 divide-y divide-border border-y border-border">
              {service.durations.map((d) => (
                <div key={d.label} className="flex items-baseline justify-between gap-6 py-6">
                  <span className="text-base">{d.label}</span>
                  <span className="font-display text-2xl text-primary">{d.price}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              All prices include GST. Custom packages available on request.
            </p>
          </div>
        </div>
      </Section>

      {service.slug === "weddings" && (
        <Section className="border-t border-border bg-card">
          <SectionHeading eyebrow="Wedding packages" title="Choose your coverage." />
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "GOLD WEDDING",
                price: "Rs. 1,50,000/-",
                events: "Bridal, Bride Groom, Wedding",
                camera: "Traditional / Candid",
                outputs: "Teaser & Full Video, Album - 1 Set"
              },
              {
                title: "PLATINUM WEDDING",
                price: "Rs. 3,50,000/-",
                events: "Bridal, Bride Groom, Wedding, Reception, Pre or Post Shoot",
                camera: "Traditional / Candid",
                outputs: "4K Teaser & 4K Full Video, Album - 3 Sets"
              },
              {
                title: "CINEMATIC GENERAL",
                price: "Rs. 4,50,000/-",
                events: "Bridal, Bride Groom, Sangeet, Mehandi, Wedding, Reception, Pre or Post Shoot",
                camera: "Traditional / Candid (For every event)",
                outputs: "4K Teaser & 4K Full Video, Album - 4 Sets"
              },
              {
                title: "CINEMATIC PERSONAL",
                price: "Rs. 6,50,000/-",
                events: "Bridal, Bride Groom, Sangeet, Mehandi, Wedding, Reception, Pre or Post Shoot",
                camera: "Traditional / Candid (For every event with film cameras)",
                outputs: "4K Teaser & 4K Full Video, Album - 8 Sets (Separate for every Event)"
              }
            ].map((pkg) => (
              <div key={pkg.title} className="flex flex-col border border-border bg-background p-8 rounded-lg shadow-sm">
                <h3 className="font-display text-lg tracking-tight text-foreground">{pkg.title}</h3>
                <p className="mt-4 font-display text-2xl text-primary font-semibold">{pkg.price}</p>
                <div className="mt-8 space-y-6 flex-1 text-sm border-t border-border pt-6">
                  <div>
                    <span className="eyebrow block !text-muted-foreground !text-[0.6rem]">Events Included</span>
                    <span className="mt-1 block text-foreground font-medium leading-relaxed">{pkg.events}</span>
                  </div>
                  <div>
                    <span className="eyebrow block !text-muted-foreground !text-[0.6rem]">Camera Style</span>
                    <span className="mt-1 block text-foreground leading-relaxed">{pkg.camera}</span>
                  </div>
                  <div>
                    <span className="eyebrow block !text-muted-foreground !text-[0.6rem]">Outputs & Deliverables</span>
                    <span className="mt-1 block text-foreground leading-relaxed">{pkg.outputs}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Experience */}
      <Section>
        <SectionHeading
          eyebrow="The experience"
          title={<>From first hello to <em className="font-display italic text-primary">final print.</em></>}
          kicker="What it actually feels like to work with us."
        />
        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {service.experience.map((step, i) => (
            <FadeIn key={step.step} delay={i * 0.06}>
              <div className="border-t border-foreground pt-6">
                <p className="eyebrow !text-muted-foreground">{step.step}</p>
                <h3 className="mt-3 font-display text-2xl leading-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section className="bg-secondary">
        <SectionHeading eyebrow="Why couples choose us" title="What you actually take home." />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {service.benefits.map((b) => (
            <div key={b.title} className="border border-border bg-background p-8">
              <h3 className="font-display text-2xl">{b.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">{b.copy}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* For / Not for */}
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div className="border-t border-foreground pt-8">
            <Eyebrow>This is for you if</Eyebrow>
            <ul className="mt-8 space-y-5">
              {service.forYou.map((it) => (
                <li key={it} className="flex items-start gap-3 text-lg">
                  <Check className="mt-1 shrink-0 text-primary" size={18} />
                  {it}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-border pt-8">
            <Eyebrow className="!text-muted-foreground">This is not for you if</Eyebrow>
            <ul className="mt-8 space-y-5">
              {service.notForYou.map((it) => (
                <li key={it} className="flex items-start gap-3 text-lg text-muted-foreground">
                  <X className="mt-1 shrink-0" size={18} />
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="border-t border-border bg-card">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Questions, answered.</h2>
            <p className="mt-6 text-muted-foreground">{service.forWho}</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion type="single" collapsible className="border-y border-border">
              {service.faqs.map((f, i) => (
                <AccordionItem key={i} value={`f-${i}`} className="border-b border-border">
                  <AccordionTrigger className="py-6 text-left font-display text-xl hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Section>

      {/* Related */}
      <Section>
        <div className="flex items-end justify-between">
          <SectionHeading eyebrow="Also from the studio" title="Related services" />
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {related.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
      </Section>

      <CTABand
        eyebrow="Book"
        title={`Reserve your ${service.name.toLowerCase()} session.`}
        service={service.slug}
      />

      {/* Lightbox Modal */}
      {lightboxIndex !== null && images.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute right-6 top-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Close gallery"
          >
            <X size={20} />
          </button>

          {/* Prev button */}
          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Image Container */}
          <div
            className="relative flex h-[80vh] w-[90vw] items-center justify-center select-none"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[lightboxIndex]}
              alt={`${service.name} large view ${lightboxIndex + 1}`}
              className="max-h-full max-w-full object-contain shadow-2xl transition-all duration-300 animate-in zoom-in-95"
            />
          </div>

          {/* Next button */}
          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 z-50 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Info bar */}
          <div className="absolute bottom-6 left-1/2 z-50 -translate-x-1/2 text-center text-white/70">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-white">
              {service.name} Gallery
            </p>
            <p className="mt-1 font-sans text-sm font-medium">
              {lightboxIndex + 1} of {images.length}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
