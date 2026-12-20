import Hero from "@/components/common/Hero";
import heroImage from "@/assets/images/home/hero.webp";
import { ROUTES } from "@/constants/routes";

const stats = [
  ["6000+", "Kitchens Delivered"],
  ["18+", "Years Experience"],
  ["100%", "Custom Design"],
];

export default function HomeHero() {
  return (
    <Hero
      variant="split"
      subtitle="Explore Modular Kitchen Designs for Delhi NCR Homes"
      title={
        <>
          Modular Kitchens
          <br />
          Crafted for Modern Homes in Delhi NCR
        </>
      }
      description="Kohinoor Modular Kitchen designs, manufactures and installs modular kitchens for homeowners in Delhi, Noida, Gurugram, Ghaziabad and Faridabad. We plan layouts, storage and finishes for apartments and villas, with custom wardrobes and furniture available alongside your kitchen."
      image={heroImage}
      imageAlt="Luxury modular kitchen design for modern Delhi NCR homes"
      primaryAction={{
        label: "Book a Free Design Consultation",
        to: ROUTES.CONTACT,
        variant: "primary",
      }}
      secondaryAction={{ label: "View Projects", to: ROUTES.PROJECTS }}
      featured={{
        tag: "Featured Project",
        title: "Contemporary Kitchen",
        subtitle: "South Delhi Residence",
      }}
    >
      <div className="mt-16 grid grid-cols-3 gap-6 border-t border-border pt-8">
        {stats.map(([value, label]) => (
          <div key={label}>
            <h2
              className="text-3xl font-medium text-dark"
            >
              {value}
            </h2>
            <p className="mt-2 text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>
    </Hero>
  );
}
