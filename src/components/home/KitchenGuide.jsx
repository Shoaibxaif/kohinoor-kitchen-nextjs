import Link from "next/link";

const layouts = [
  [
    "L-Shaped",
    "/l-shaped-kitchen/",
    "65–100+ sq.ft",
    "Homes with two adjoining kitchen walls",
    "Keeps the centre open for dining or movement",
    "Plan corner storage access and keep hob clear of the corner",
  ],
  [
    "U-Shaped",
    "/u-shaped-kitchen/",
    "100+ sq.ft (8 ft min width)",
    "Kitchens with three usable cabinet walls",
    "Most connected worktop and storage capacity",
    "Allow enough aisle width for two cooks and opposing drawers",
  ],
  [
    "Parallel",
    "/parallel-kitchen/",
    "7.5–8.5 ft width (3.5–4.5 ft aisle)",
    "Rectangular kitchens with two facing walls",
    "Clean split between wet cleaning and dry cooking zones",
    "Check utility balcony door swing and drawer clearance",
  ],
  [
    "Island",
    "/island-kitchen/",
    "150+ sq.ft (3–4 ft clearance)",
    "Open-plan villas and large apartments",
    "Central prep zone, seating, and social focal point",
    "Plan chimney ducting plus floor plumbing/electrical lines early",
  ],
  [
    "Straight",
    "/straight-kitchen/",
    "8–10+ ft single wall",
    "Compact 1BHK flats, studios, and open living walls",
    "Linear efficiency with zero blind corners",
    "Balance worktop stretch with tall pantry and loft storage",
  ],
];

export default function KitchenGuide() {
  return (
    <section className="mt-16 border-t border-border pt-12 lg:mt-20 lg:pt-16" aria-labelledby="kitchen-guide-title">
      <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-accent">Kitchen planning guide</p>
      <h3 id="kitchen-guide-title" className="text-2xl leading-tight text-dark md:text-3xl">Which modular kitchen layout <em>suits your home?</em></h3>
      <p className="mt-6 leading-8 text-mid">
        Choose a layout around your available walls, doorways, appliances and cooking habits.
        A straight or L-shaped kitchen suits a compact apartment; a U-shaped or island
        layout needs enough floor area to move comfortably. Compare dimensions and trade-offs below before planning your design.
      </p>
      <div className="mt-10 overflow-x-auto border border-border" role="region" aria-label="Kitchen layout comparison" tabIndex={0}>
        <table className="w-full min-w-[780px] bg-white text-left text-sm leading-7">
          <thead className="bg-cream text-dark">
            <tr>
              {["Layout", "Recommended Space", "Suitable Home", "Main Benefit", "What to Check"].map((heading) => (
                <th key={heading} scope="col" className="px-5 py-4 font-medium">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {layouts.map(([name, href, space, homeType, benefit, consideration]) => (
              <tr key={name} className="border-t border-border">
                <th scope="row" className="whitespace-nowrap px-5 py-5 font-medium text-dark">
                  <Link href={href} className="underline underline-offset-4 hover:text-accent">
                    {name} Kitchen
                  </Link>
                </th>
                <td className="px-5 py-5 font-medium text-dark">{space}</td>
                <td className="px-5 py-5 text-mid">{homeType}</td>
                <td className="px-5 py-5 text-mid">{benefit}</td>
                <td className="px-5 py-5 text-mid">{consideration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
