import { getProduct } from "@/lib/shopify";
import type { Product } from "@/lib/shopify";
import Gallery from "./ui/Gallery";
import Accordions from "./ui/Accordions";

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ handle: string }> 
}) {
  const { handle } = await params;
  const product: Product | null = await getProduct(handle);
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">Produkt nicht gefunden</h1>
          <p className="text-gray-600 mb-8">
            Das gewünschte Produkt konnte nicht geladen werden.
          </p>
          <a 
            href="/shop" 
            className="text-sm uppercase tracking-wider border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors"
          >
            Zurück zum Shop
          </a>
        </div>
      </div>
    );
  }

  const mf = product.metafields ?? {};

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-10 lg:px-20 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-10 lg:gap-16">
        <div>
          <Gallery images={product.images} />
        </div>
          <div>
            <section className="pb-8 text-center">
              <h1 className="font-playfair text-[32px] font-bold tracking-[0.02em] text-black mb-4">{product.title}</h1>
              <p className="font-dmsans text-[20px] font-medium text-black mb-8">{product.price}</p>
              <div className="border-t border-[#E5E5E5]" />
            </section>

            <section className="py-8">
              <div className="space-y-8">
                <div>
                  <div className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.15em] text-black mb-2">Herkunft</div>
                  <div className="font-dmsans text-[13px] leading-[1.6] text-black">{mf["herkunft"] ?? "—"}</div>
                </div>
                <div>
                  <div className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.15em] text-black mb-2">Größe</div>
                  <div className="font-dmsans text-[13px] leading-[1.6] text-black">{mf["height"] ?? mf["size_range"] ?? "—"}</div>
                </div>
                <div>
                  <div className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.15em] text-black mb-2">Vorliebe</div>
                  <div className="font-dmsans text-[13px] leading-[1.6] text-black">{mf["care"] ?? "—"}</div>
                </div>
                <div>
                  <div className="font-dmsans text-[11px] font-semibold uppercase tracking-[0.15em] text-black mb-2">Designfaktor</div>
                  <div className="font-dmsans text-[13px] leading-[1.6] text-black">{mf["design"] ?? "—"}</div>
                </div>
              </div>
              <div className="border-t border-[#E5E5E5] mt-8" />
            </section>

            <section className="py-8">
              <p className="font-dmsans text-[14px] leading-[1.7] text-black max-w-prose">
                {product.shortDescription}
              </p>
              <div className="border-t border-[#E5E5E5] mt-8" />
            </section>

            <section className="py-8">
              <button className="w-full bg-black text-white uppercase text-[12px] tracking-[0.2em] py-[20px] mt-8 mb-10 transition-transform duration-200 hover:scale-[1.01]">
                Add to Cart
              </button>
              <div className="border-t border-[#E5E5E5] mt-8" />
            </section>

            <section className="pt-8">
              <Accordions
              sections={[
                {
                  title: "PRODUKTDETAILS",
                  content: `${product.shortDescription ?? ""}\n\nMaterial: Pflanze, Topf optional.\nLieferumfang: Pflanze, Pflegehinweise.`,
                },
                {
                  title: "SIZE & FIT",
                  content: `Höhe: ${mf["height"] ?? "—"}\nBreite: ${mf["width"] ?? "—"}\nTopf: ${mf["pot"] ?? "—"}\nMaturity: ${mf["maturity"] ?? "—"}`,
                },
                {
                  title: "VERSAND",
                  content:
                    "Versand: Schweiz CHF 20.\nLieferzeit: 4–6 Wochen.\nSichere Verpackung. Pflegehinweise inklusive.",
                },
                {
                  title: "VORLIEBE & PFLEGE",
                  content: `💧 Gießen: ${mf["giessen"] ?? "—"}\n☀️ Licht: ${mf["licht"] ?? "—"}\n🌡️ Temperatur: ${mf["temperatur"] ?? "—"}\n💨 Luftfeuchtigkeit: ${mf["luftfeuchte"] ?? "—"}`,
                },
                {
                  title: "KLIMAWIRKUNG",
                  content: `🌱 Luftreinigung: ${mf["luftreinigung"] ?? "—"}\n💨 CO₂-Bindung: ${mf["co2"] ?? "—"}\n🌿 Sauerstoff-Produktion: ${mf["sauerstoff"] ?? "—"}`,
                },
              ]}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}


