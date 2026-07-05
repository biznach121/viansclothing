import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Lookbook — ${brand.name}`,
  description: "Vian’s Clothing editorial imagery from Kumasi, Ghana.",
};

interface LookbookEntry {
  drop: string;
  title: string;
  hero: string;
  tiles: string[];
  byline: string;
  date: string;
}

const ENTRIES: LookbookEntry[] = [
  {
    drop: "Edit 01",
    title: "Office, after dark.",
    date: "Spring 2026",
    byline: "Photographed for Vian’s Clothing in Kumasi.",
    hero: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&h=1100&fit=crop&auto=format&q=85",
    tiles: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1485518882345-15568b007407?w=900&h=1200&fit=crop&auto=format&q=85",
    ],
  },
  {
    drop: "Edit 02",
    title: "Black, white, composed.",
    date: "Winter 2025",
    byline: "A monochrome wardrobe study.",
    hero: "https://images.unsplash.com/photo-1467043153537-a4fba2cd39ef?w=1800&h=1100&fit=crop&auto=format&q=85",
    tiles: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1542838686-37da4a9fd1b3?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&h=1200&fit=crop&auto=format&q=85",
    ],
  },
  {
    drop: "Edit 03",
    title: "Tailored precision.",
    date: "Autumn 2025",
    byline: "Everyday silhouettes with evening polish.",
    hero: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=1800&h=1100&fit=crop&auto=format&q=85",
    tiles: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&h=1200&fit=crop&auto=format&q=85",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=900&h=1200&fit=crop&auto=format&q=85",
    ],
  },
];

export default function LookbookPage() {
  return (
    <article>
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">
            Lookbook
          </p>
          <h1 className="font-display text-[clamp(3rem,9vw,7rem)] uppercase mb-4 tracking-normal leading-[0.92]">
            The edits, in full.
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            A graphic study of office, suits, sets, tops, and dresses in the
            {brand.name} language — simple, elegant, confident.
          </p>
        </div>
      </section>

      {ENTRIES.map((entry, i) => (
        <section key={entry.drop} className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
            <div className="flex items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  {entry.drop} · {entry.date}
                </p>
                <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] uppercase m-0 tracking-normal leading-[0.95]">
                  {entry.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-2">{entry.byline}</p>
              </div>
              <Link
                href="/shop"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                Shop {entry.drop}
              </Link>
            </div>

            <div className="relative w-full aspect-[16/9] overflow-hidden bg-muted mb-3">
              <Image
                src={entry.hero}
                alt={`${entry.drop} hero — ${entry.title}`}
                fill
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {entry.tiles.map((src, ti) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] overflow-hidden bg-muted"
                >
                  <Image
                    src={src}
                    alt={`${entry.drop} editorial ${ti + 1}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </article>
  );
}
