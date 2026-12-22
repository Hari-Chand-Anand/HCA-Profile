import { SocialLink } from "@/components/SocialLink";
import type { Brand } from "@/data/brands";

type BrandCardProps = {
  brand: Brand;
  index: number;
  featured?: boolean;
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function BrandCard({ brand, index, featured = false }: BrandCardProps) {
  const delayClass = ["animate-delay-0", "animate-delay-1", "animate-delay-2"][index] ?? "animate-delay-0";

  return (
    <article
      className={[
        "glass-card flex h-full flex-col rounded-lg border border-white/90 px-5 py-6 opacity-0 shadow-card transition-all duration-300",
        "hover:-translate-y-1 hover:border-slate-200 hover:shadow-cardHover sm:px-7 sm:py-7",
        "animate-fade-up",
        delayClass,
        featured ? "border-accent/20 bg-white/85 ring-1 ring-accent/10" : "",
      ].join(" ")}
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
          {featured ? "Featured" : `0${index + 1}`}
        </span>
        <span className="h-px w-10 bg-slate-200" />
      </div>

      <div className={featured ? "flex flex-col items-center text-center md:flex-row md:gap-10 md:text-left" : "flex flex-col items-center text-center"}>
        <div className={[
          "flex min-h-[82px] w-full max-w-[220px] items-center justify-center rounded-md border border-slate-100 bg-white px-5 py-4 shadow-sm shadow-slate-200/50 sm:max-w-[240px]",
          featured ? "md:w-[280px] md:max-w-none md:min-h-[112px] md:shrink-0" : "",
        ].join(" ")}>
          {brand.logoUrl ? (
            <img
              src={brand.logoUrl}
              alt={`${brand.name} logo`}
              className={featured ? "max-h-16 w-full object-contain sm:max-h-20" : "max-h-12 w-full object-contain sm:max-h-14"}
              loading="eager"
            />
          ) : (
            <span className="text-base font-semibold tracking-[0.25em] text-accent">{getInitials(brand.name)}</span>
          )}
        </div>

        <div className={featured ? "mt-5 flex w-full flex-col items-center md:mt-0 md:items-start" : "mt-5 flex w-full flex-col items-center"}>
          <h2 className="max-w-[16ch] text-[1.65rem] font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-[1.8rem]">
            {brand.name}
          </h2>
        </div>
      </div>

      <div className={[
        "mx-auto mt-7 h-px w-full bg-gradient-to-r from-transparent via-slate-200/95 to-transparent",
        featured ? "max-w-none" : "max-w-[420px]",
      ].join(" ")} />

      <div className={[
        "mx-auto mt-auto grid w-full grid-cols-1 gap-3 pt-7 min-[280px]:grid-cols-2 sm:gap-4",
        featured ? "max-w-none md:grid-cols-4" : "max-w-[420px]",
      ].join(" ")}>
        {brand.platforms.map((platform) => (
          <SocialLink key={`${brand.id}-${platform.name}`} brandId={brand.id} platform={platform} />
        ))}
      </div>
    </article>
  );
}
