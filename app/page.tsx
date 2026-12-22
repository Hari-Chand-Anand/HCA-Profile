import { BrandCard } from "@/components/BrandCard";
import { brands } from "@/data/brands";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eef1f4] text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(255,255,255,1),transparent_34%),linear-gradient(135deg,rgba(0,113,227,0.06),transparent_38%,rgba(194,65,12,0.04))]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(15,23,42,.8)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,.8)_1px,transparent_1px)] [background-size:32px_32px]" />

      <section className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
        <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="mb-5 flex h-11 items-center gap-2 rounded-full border border-slate-900/10 bg-white/75 px-4 shadow-sm shadow-slate-900/5 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-[#0071e3]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-slate-600">
              HCA Group
            </span>
          </div>
          <h1 className="text-balance text-4xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-5xl lg:text-[56px]">
            One group. Three brands.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-500 sm:text-lg">
            Discover our businesses and connect with us across every platform.
          </p>
        </header>

        <div className="mx-auto mt-9 grid w-full max-w-5xl gap-5 sm:mt-12 md:grid-cols-2">
          {brands.map((brand, index) => (
            <div
              key={brand.id}
              className={index === 0 ? "md:col-span-2 md:mx-auto md:w-[calc(50%-0.625rem)]" : ""}
            >
              <BrandCard brand={brand} index={index} />
            </div>
          ))}
        </div>

        <footer className="mt-auto pt-10 text-center text-xs font-medium text-slate-400 sm:pt-14">
          © 2026 HCA Group · All rights reserved
        </footer>
      </section>
    </main>
  );
}
