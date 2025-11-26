const trustedBrands = [
  "UrbanEats",
  "Spice Garden",
  "BlueWave Café",
  "PrimeNest Realty",
  "Oakridge Homes",
  "CareFirst Clinic",
  "WellnessPoint",
  "CleanWorks Pro",
  "RepairRight Services",
  "TrendHub Store",
  "StyleMart",
];

export function TrustedBySection() {
  return (
    <section className="mt-20 mb-20">
      <div className="text-center text-xs md:text-sm">
        <span className="font-medium text-slate-300 font-semibold">
          Trusted by businesses
        </span>
      </div>

      <div className="trusted-marquee-wrapper mt-6">
        <div className="trusted-marquee-track opacity-70 text-sm md:text-md font-semibold text-slate-400">
          {trustedBrands.map((name) => (
            <span key={name}>{name}</span>
          ))}

          {trustedBrands.map((name) => (
            <span key={name + "-2"}>{name}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
