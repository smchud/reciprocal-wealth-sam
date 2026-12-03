import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SectionLabel from "@/components/shared/SectionLabel";
import FadeIn from "@/components/shared/FadeIn";
import { videos } from "@/data/videos";
import StippleEdge from "@/components/shared/StippleEdge";

const description = "Short films on how Reciprocal Wealth works and why it is built the way it is.";

export const metadata: Metadata = {
  title: "Videos",
  description,
  openGraph: { title: "Videos", description, images: ["/images/og-default.png"] },
};

function longDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function VideosPage() {
  // Hidden until the first film is published.
  if (videos.length === 0) notFound();
  const [featured, ...rest] = videos;

  return (
    <div>
      <section className="relative bg-deep-forest py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-6">
          <SectionLabel className="text-forest-50">Videos</SectionLabel>
          <h1 className="mt-4 font-serif text-[32px] md:text-[36px] tracking-[-0.5px] text-white leading-tight">
            The firm, in <span className="italic">motion.</span>
          </h1>
        </div>
        <StippleEdge />
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <FadeIn>
            <article>
              <div className="aspect-video w-full overflow-hidden border border-near-black/10 bg-card">
                <video
                  className="h-full w-full"
                  src={featured.src}
                  poster={featured.poster}
                  controls
                  preload="metadata"
                  playsInline
                />
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-serif text-2xl md:text-[28px] tracking-[-0.3px] text-near-black">{featured.title}</h2>
                <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-forest">
                  {featured.duration} · {longDate(featured.published)}
                </p>
              </div>
              <p className="mt-2 text-sm text-stone leading-relaxed">{featured.description}</p>
            </article>
          </FadeIn>

          {rest.length > 0 && (
            <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-2">
              {rest.map((v) => (
                <FadeIn key={v.slug}>
                  <article>
                    <div className="aspect-video w-full overflow-hidden border border-near-black/10 bg-card">
                      <video
                        className="h-full w-full"
                        src={v.src}
                        poster={v.poster}
                        controls
                        preload="metadata"
                        playsInline
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-xl text-near-black">{v.title}</h3>
                    <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.1em] text-forest">
                      {v.duration} · {longDate(v.published)}
                    </p>
                    <p className="mt-2 text-sm text-stone leading-relaxed">{v.description}</p>
                  </article>
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
