import Link from "next/link";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const carcassRows = [
  [
    "HDHMR (High Density High Moisture Resistance)",
    "High (engineered for humid Indian kitchens)",
    "Dense homogeneous core; smooth CNC routing & clean edge-banding",
    "Dry cabinets, base drawers, wall units & routed shutters",
    "Avoid prolonged standing water; seal all sink-area cut edges",
  ],
  [
    "BWP IS:710 Marine Plywood",
    "Very High (boiling water proof phenol-bonded)",
    "Superior screw-holding strength & multi-layer structural stability",
    "Wet under-sink zones, dishwasher surrounds & heavy cookware bays",
    "Requires calibrated sheets and quality laminate/edge sealing",
  ],
  [
    "MDF (Medium Density Fibreboard)",
    "Low to Moderate (not suited for wet base zones)",
    "Uniform smooth surface ideal for seamless painted finishes",
    "Dry decorative wall shutters, PU/lacquered panels & open shelving",
    "Best restricted to dry overhead sections away from sink steam",
  ],
];

const finishRows = [
  [
    "Matte / Textured Laminate",
    "Understated, fingerprint-friendly solids, wood grains & stone textures",
    "High scratch, heat & stain resistance; wipes clean with a mild cloth",
    "Busy Indian family kitchens prioritizing durability and easy daily care",
  ],
  [
    "High-Gloss Acrylic",
    "Mirror-like contemporary sheen that reflects light in compact kitchens",
    "Non-porous and moisture-safe; wipe spills quickly to prevent fine swirl marks",
    "Modern apartments & open-plan kitchens seeking a bright, sleek look",
  ],
  [
    "PU (Polyurethane) Paint",
    "Seamless, edge-free luxury finish in matte, satin, or high-gloss tones",
    "Easy to wipe down; heavy impact chips require professional touch-up",
    "Bespoke designer kitchens, shaker profiles & handle-less fluted fronts",
  ],
];

const budgetRows = [
  [
    "Layout & Running Feet",
    "Straight or compact L-shaped wall runs with minimal corner units",
    "U-shaped, large parallel, or open-plan island with tall columns",
    "Total cabinet surface area, countertop stretch & corner mechanisms scale material volume",
  ],
  [
    "Carcass Board",
    "Calibrated HDHMR across dry cabinets with BWP IS:710 in sink zone",
    "Full BWP IS:710 marine plywood carcass or heavy-duty HDHMR throughout",
    "Core board grade dictates long-term moisture resistance and structural longevity",
  ],
  [
    "Shutter Finish",
    "Matte or textured high-pressure laminate with matching PVC edge-banding",
    "High-gloss acrylic, anti-fingerprint matte, fluted profiles, or seamless PU paint",
    "Multi-coat spray finishing and imported acrylic sheets require extra factory labor",
  ],
  [
    "Hardware Tier",
    "Ebco / Ozone / Korraline reliable channels, hinges & everyday baskets",
    "Blum / Hafele / Hettich German soft-close tandems, lift-ups & concealed runners",
    "Weight ratings, cycle lifespan & soft-close damping drive long-term smoothness",
  ],
  [
    "Internal Accessories",
    "Essential cutlery tray, bottle pull-out & under-sink organizer",
    "Magic Corner / Carousel, tall larder pantry, tandem boxes & rolling appliance garage",
    "Specialized pull-out steel/glass mechanisms maximize access inside deep cabinets",
  ],
];

export default function ComparisonTables() {
  return (
    <section
      className="bg-white py-24 lg:py-32 border-t border-border"
      aria-labelledby="kitchen-comparison-title"
    >
      <Container>
        <SectionHeading
          id="kitchen-comparison-title"
          tag="Buyer Comparison Guides"
          title="Materials, Finishes &"
          italicWord="Budget Drivers"
        />

        <p className="mx-auto mt-6 max-w-3xl text-center leading-8 text-muted">
          Compare core cabinet boards, shutter finishes, and configuration tiers
          side by side before your showroom consultation. Every quote from
          Kohinoor Modular Kitchen is itemized after free site measurement — no
          flat estimates or hidden charges.
        </p>

        {/* Table 1: Carcass Board Comparison */}
        <div className="mt-16">
          <h3 className="text-2xl text-dark md:text-3xl">
            Carcass Board Comparison: <em>HDHMR vs. BWP Plywood vs. MDF</em>
          </h3>
          <p className="mt-3 max-w-3xl text-mid leading-7">
            The carcass is the hidden structural box behind your shutters.
            Choosing the right core prevents swelling from daily Indian boiling,
            steaming, and wet cleaning.
          </p>
          <div
            className="mt-6 overflow-x-auto border border-border"
            role="region"
            aria-label="Carcass board comparison table"
            tabIndex={0}
          >
            <table className="w-full min-w-[780px] bg-white text-left text-sm leading-7">
              <thead className="bg-cream text-dark">
                <tr>
                  {[
                    "Material",
                    "Moisture Resistance",
                    "Core Strength",
                    "Best Application",
                    "Key Consideration",
                  ].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 font-medium">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {carcassRows.map(([material, moisture, strength, best, note]) => (
                  <tr key={material} className="border-t border-border">
                    <th scope="row" className="px-5 py-5 font-medium text-dark">
                      {material}
                    </th>
                    <td className="px-5 py-5 text-mid">{moisture}</td>
                    <td className="px-5 py-5 text-mid">{strength}</td>
                    <td className="px-5 py-5 text-mid">{best}</td>
                    <td className="px-5 py-5 text-mid">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: Shutter Finish Comparison */}
        <div className="mt-16">
          <h3 className="text-2xl text-dark md:text-3xl">
            Shutter Finish Comparison: <em>Laminate vs. Acrylic vs. PU Paint</em>
          </h3>
          <p className="mt-3 max-w-3xl text-mid leading-7">
            Shutters define how your kitchen handles turmeric spills, oil
            vapours, fingerprints, and natural light over years of daily use.
          </p>
          <div
            className="mt-6 overflow-x-auto border border-border"
            role="region"
            aria-label="Shutter finish comparison table"
            tabIndex={0}
          >
            <table className="w-full min-w-[700px] bg-white text-left text-sm leading-7">
              <thead className="bg-cream text-dark">
                <tr>
                  {[
                    "Finish",
                    "Visual Style",
                    "Scratch & Stain Care",
                    "Best Suited For",
                  ].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 font-medium">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {finishRows.map(([finish, style, care, suited]) => (
                  <tr key={finish} className="border-t border-border">
                    <th scope="row" className="whitespace-nowrap px-5 py-5 font-medium text-dark">
                      {finish}
                    </th>
                    <td className="px-5 py-5 text-mid">{style}</td>
                    <td className="px-5 py-5 text-mid">{care}</td>
                    <td className="px-5 py-5 text-mid">{suited}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 3: Cost Factors & Configuration Scope */}
        <div className="mt-16">
          <h3 className="text-2xl text-dark md:text-3xl">
            Modular Kitchen Cost Factors &amp; <em>Configuration Scope</em>
          </h3>
          <p className="mt-3 max-w-3xl text-mid leading-7">
            Two kitchens with identical floor area can vary significantly in
            investment based on board grade, finish, and hardware tier. Use this
            scope matrix to prioritize where your budget delivers the most daily
            value.
          </p>
          <div
            className="mt-6 overflow-x-auto border border-border"
            role="region"
            aria-label="Modular kitchen cost factors and configuration scope"
            tabIndex={0}
          >
            <table className="w-full min-w-[760px] bg-white text-left text-sm leading-7">
              <thead className="bg-cream text-dark">
                <tr>
                  {[
                    "Cost Factor",
                    "Standard Build",
                    "Premium / Luxury Build",
                    "Why It Affects Budget",
                  ].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-4 font-medium">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {budgetRows.map(([factor, standard, premium, impact]) => (
                  <tr key={factor} className="border-t border-border">
                    <th scope="row" className="whitespace-nowrap px-5 py-5 font-medium text-dark">
                      {factor}
                    </th>
                    <td className="px-5 py-5 text-mid">{standard}</td>
                    <td className="px-5 py-5 text-mid">{premium}</td>
                    <td className="px-5 py-5 text-mid">{impact}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm text-mid">
            Ready to compare boards and hardware samples in person?{" "}
            <Link
              href="/contact/"
              className="font-medium text-dark underline underline-offset-4 hover:text-accent"
            >
              Book a free site measurement &amp; itemized quote
            </Link>{" "}
            at our Ghaziabad showroom.
          </p>
        </div>
      </Container>
    </section>
  );
}
