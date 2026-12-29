import Image from "next/image";
import { AmazonButton } from "@/components/amazon-button";
import { StickyCta } from "@/components/sticky-cta";
import { faqs, features, gallery, site, specs, steps } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/images/ouro-nova.png`,
      email: site.email,
      telephone: site.phone,
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="bg-linear-to-b from-white to-cream">
          <div className="wrap grid items-center gap-8 pt-8 pb-12 md:grid-cols-2 md:gap-14 md:py-14">
            <div>
              <h1 className="text-[clamp(2.9rem,7vw,5.5rem)] leading-[1.06]">
                Convert waste. <span className="text-leaf">Efficiently</span>
              </h1>
              <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-ink/75">
                The countertop machine that shrinks your kitchen waste by 90% and turns
                it into a soil supplement for your garden.
              </p>
              <AmazonButton placement="hero" className="mt-7 w-full text-lg sm:w-auto" />
              <p className="mt-3 text-sm text-ink/70">
                See today&apos;s price and delivery date on Amazon.
              </p>
            </div>
            <Image
              src="/images/convert-waste.jpg"
              alt="Hand dropping vegetable scraps into the open Ouronova machine on a kitchen counter"
              width={534}
              height={612}
              preload
              sizes="(min-width: 768px) 534px, 100vw"
              className="aspect-square w-full rounded-2xl object-cover object-bottom md:aspect-auto md:max-w-[534px] md:justify-self-end"
            />
          </div>
        </section>

        <section aria-label="Key facts" className="bg-forest text-white">
          <dl className="wrap grid grid-cols-3 gap-4 py-8 text-center">
            {[
              ["90%", "less waste"],
              ["≤ 56 dB", "quiet running"],
              ["3.8 L", "bucket"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-white/75 sm:text-base">{label}</dt>
                <dd className="font-display text-2xl sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="how-it-works" className="bg-cream py-16 md:py-24">
          <div className="wrap">
            <h2 className="section-title text-center">
              <span className="text-leaf">Three</span> simple steps
            </h2>
            <ol className="mt-10 grid gap-8 md:mt-14 md:grid-cols-3 md:gap-10">
              {steps.map((step, i) => (
                <li key={step.title} className="flex items-center gap-5 md:flex-col md:text-center">
                  <Image src={step.image} alt={step.alt} width={436} height={436} sizes="(min-width: 768px) 288px, 112px" className="size-28 shrink-0 md:size-72" />
                  <div>
                    <h3 className="text-xl md:text-2xl">{i + 1}. {step.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-ink/75 md:mx-auto md:max-w-[17rem]">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="features" className="py-16 md:py-24">
          <div className="wrap grid items-center gap-10 md:grid-cols-[5fr_6fr] md:gap-16">
            <Image
              src="/images/waste-fertilizer.jpg"
              alt="Food waste goes into the Ouronova and comes out as nutrient-rich soil supplement"
              width={600}
              height={696}
              sizes="(min-width: 768px) 500px, 100vw"
              className="w-full rounded-2xl"
            />
            <div>
              <h2 className="section-title">Kitchen waste to sustainable soil</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {features.map((f) => (
                  <li key={f.title}>
                    <h3 className="text-xl">{f.title}</h3>
                    <p className="mt-1 leading-relaxed text-ink/75">{f.text}</p>
                  </li>
                ))}
              </ul>
              <AmazonButton placement="features" className="mt-9 w-full sm:w-auto" />
            </div>
          </div>
        </section>

        <section id="specs" className="border-t-8 border-leaf bg-cream py-16 md:py-24">
          <div className="wrap grid gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
            <div className="md:sticky md:top-28 md:self-start">
              <h2 className="section-title">Ouronova ON-MINI-1A</h2>
              <p className="mt-4 leading-relaxed text-ink/75">
                A sleek, modern footprint that fits your countertop.
              </p>
              <dl className="mt-6">
                {specs.map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-ink/10 py-3">
                    <dt className="text-ink/70">{label}</dt>
                    <dd className="text-right font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
              <AmazonButton placement="specs" className="mt-8 w-full">Check price on Amazon</AmazonButton>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {gallery.map((g) => (
                <li key={g.src} className="overflow-hidden rounded-xl bg-white">
                  <Image
                    src={g.src}
                    alt={g.alt}
                    width={575}
                    height={556}
                    sizes="(min-width: 768px) 340px, (min-width: 640px) 50vw, 100vw"
                    className={g.crop ? "aspect-[575/556] w-full origin-bottom scale-108 object-cover" : "w-full"}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="faq" className="py-16 md:py-24">
          <div className="wrap max-w-3xl!">
            <h2 className="section-title text-center">Questions before you buy</h2>
            <div className="mt-8">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0 text-leaf-deep transition-transform group-open:rotate-180 motion-reduce:transition-none" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m5 8 5 5 5-5" />
                    </svg>
                  </summary>
                  <p className="pb-5 leading-relaxed text-ink/75">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-center text-ink/75">
              Something else? Call{" "}
              <a href={site.phoneHref} className="font-bold whitespace-nowrap text-leaf-deep underline underline-offset-4">{site.phone}</a>
            </p>
          </div>
        </section>

        <section id="about" className="bg-cream py-16 md:py-20">
          <div className="wrap grid items-center gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <Image src="/images/green-earth.png" alt="" width={600} height={600} sizes="260px" className="mx-auto w-36 md:w-64" />
            <div>
              <h2 className="section-title">Why we make it</h2>
              <p className="mt-4 max-w-[62ch] leading-relaxed text-ink/75">
                Ouronova builds practical, sustainable technology for everyday waste. Our
                machines break food waste down by up to 90%, easing the burden on
                landfills, and the remaining 10% goes back to the soil. Waste is not
                discarded. It becomes a resource.
              </p>
            </div>
          </div>
        </section>

        <section className="relative isolate overflow-hidden py-20 md:py-32">
          <Image src="/images/kitchen-waste.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover" />
          <div className="wrap">
            <div className="max-w-xl rounded-2xl border border-leaf bg-white/90 p-7 md:p-10">
              <h2 className="section-title">Make your kitchen hygienic and organic</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/75">
                From scrap to something useful, with advanced odour filtration.
              </p>
              <AmazonButton placement="final" className="mt-7 w-full text-lg sm:w-auto" />
            </div>
          </div>
        </section>
      </main>
      <StickyCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
