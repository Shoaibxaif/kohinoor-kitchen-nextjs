import Link from "next/link";
import { ROUTES } from "@/constants/routes";

const layouts = [
  ["L-shaped", ROUTES.L_SHAPED_KITCHEN, "Homes with two adjoining kitchen walls", "Keeps the centre open", "Plan access to corner storage"],
  ["U-shaped", ROUTES.U_SHAPED_KITCHEN, "Kitchens with three usable sides", "More connected worktop and storage space", "Allow room between opposing cabinets"],
  ["Parallel", ROUTES.PARALLEL_KITCHEN, "Long kitchens with two facing walls", "Separate preparation and cooking areas", "Check aisle space and door clearance"],
  ["Island", ROUTES.ISLAND_KITCHEN, "Open-plan homes with room around a central unit", "Extra preparation space and a social focal point", "Check circulation and any plumbing or electrical needs"],
  ["Straight", ROUTES.STRAIGHT_KITCHEN, "Compact homes with one available wall", "Keeps cabinetry along a single wall", "Balance worktop space with appliances"],
];

export default function KitchenGuide() {
  return (
    <section className="mt-16 border-t border-border pt-12 lg:mt-20 lg:pt-16" aria-labelledby="kitchen-guide-title">
      <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-accent">Kitchen planning guide</p>
      <h3 id="kitchen-guide-title" className="text-2xl leading-tight text-dark md:text-3xl">Which modular kitchen layout <em>suits your home?</em></h3>
      <p className="mt-6 leading-8 text-mid">
        Choose a layout around your available walls, doorways, appliances and cooking habits.
        A straight or L-shaped kitchen can suit a compact apartment; a U-shaped or island
        layout needs enough room to move comfortably. Compare the options below before planning your design.
      </p>
      <div className="mt-10 overflow-x-auto border border-border" role="region" aria-label="Kitchen layout comparison" tabIndex={0}>
        <table className="w-full min-w-[680px] bg-white text-left text-sm leading-7">
          <thead className="bg-cream text-dark">
            <tr>{["Layout", "Suitable space", "Main benefit", "What to check"].map((heading) => <th key={heading} scope="col" className="px-5 py-4 font-medium">{heading}</th>)}</tr>
          </thead>
          <tbody>
            {layouts.map(([name, href, space, benefit, consideration]) => (
              <tr key={name} className="border-t border-border">
                <th scope="row" className="px-5 py-5 font-medium text-dark"><Link href={href} className="underline underline-offset-4 hover:text-muted">{name} kitchens</Link></th>
                <td className="px-5 py-5 text-mid">{space}</td>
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
