import heroImage from "@/assets/images/dining/hero.jpg";

import dining1 from "@/assets/images/dining/gallery-1.jpg";
import dining2 from "@/assets/images/dining/gallery-2.jpg";
import dining3 from "@/assets/images/dining/gallery-3.jpg";

export const diningFurnitureData = {
  hero: {
    tag: "Custom Dining Sets — Delhi NCR",

    title: "Custom Dining Tables & Chair Sets in Delhi NCR",

    description:
      "Made-to-order 4, 6, and 8-seater dining sets featuring Italian marble/onyx, quartz/sintered stone, or solid Teak/Sheesham tops paired with PVD-coated stainless steel or solid wood bases and ergonomic upholstered chairs.",

    image: heroImage,

    imageAlt: "Custom 6-seater dining table and upholstered chair set in Delhi NCR",

    featured: {
      title: "Modern Dining Set",
      subtitle: "South Delhi Residence",
    },
  },

  gallery: {
    tag: "Featured Collection",

    title: "Beautiful",

    italicWord: "Dining Spaces",

    projects: [
      {
        title: "6-Seater Dining Set",
        location: "Delhi",
        type: "Solid Wood",
        image: dining1,
      },
      {
        title: "Modern Marble Dining Table",
        location: "Noida",
        type: "Luxury Dining",
        image: dining2,
      },
      {
        title: "Contemporary Dining Space",
        location: "Gurugram",
        type: "Premium Collection",
        image: dining3,
      },
    ],
  },

  tables: [
    {
      title: "Dining Table Dimensions &",
      italicWord: "Room Clearance Guide",
      ariaLabel: "Dining table dimensions and room clearance guide",
      description:
        "Allow 30–36 inches around every occupied edge so diners can push chairs back and walk behind seated guests comfortably.",
      columns: [
        "Seating Capacity",
        "Typical Table Size",
        "Min. Recommended Room Size",
        "Chair Pull-Out Clearance",
      ],
      rows: [
        [
          "4-Seater Dining Set",
          "4×3 ft (rectangular) or 3.5–4 ft round",
          "9×8 ft minimum",
          "30–36 inches around occupied sides",
        ],
        [
          "6-Seater Dining Set",
          "6×3 ft rectangular",
          "11×8 ft minimum",
          "30–36 inches around occupied sides",
        ],
        [
          "8-Seater Dining Set",
          "7–8×3.5 ft rectangular",
          "12×9 ft minimum",
          "30–36 inches around occupied sides",
        ],
      ],
    },
    {
      title: "Tabletop & Base",
      italicWord: "Material Comparison",
      ariaLabel: "Dining tabletop and base material comparison",
      description:
        "Match tabletop porosity, heat durability, and base aesthetics to how heavily your family uses the dining table daily.",
      columns: [
        "Material",
        "Heat & Stain Resistance",
        "Maintenance",
        "Design Aesthetic",
      ],
      rows: [
        [
          "Italian Marble / Onyx",
          "High heat tolerance; porous surface can etch with acids/turmeric",
          "Periodic sealing & quick wipe-up of acidic spills",
          "Timeless luxury veining suited to formal dining spaces",
        ],
        [
          "Quartz / Sintered Stone",
          "Very high stain, scratch & heat resistance (sintered stone excels outdoors/hot pans)",
          "Low-maintenance non-porous surface; wipe with mild soap",
          "Crisp contemporary veining in matte or polished slabs",
        ],
        [
          "Solid Wood (Teak / Sheesham)",
          "Good daily durability; use trivets/coasters for hot cookware",
          "Occasional polishing or PU top-coat touch-up over years",
          "Warm organic grain pairing effortlessly with wood kitchens",
        ],
        [
          "PVD-Coated Stainless Steel Base",
          "High moisture, rust & scuff resistance",
          "Effortless damp microfiber wipe-down",
          "Sleek modern gold, champagne, bronze, or matte black statement legs",
        ],
        [
          "Solid Wood Base",
          "Strong structural stability & weight load for stone slabs",
          "Keep dry during floor mopping; mild wood cleaner",
          "Warm sculptural craftsmanship ideal for classic & Japandi homes",
        ],
      ],
    },
  ],

  relatedLinks: [
    {
      label: "Open-Plan Kitchen",
      title: "Island Modular Kitchen",
      href: "/island-kitchen/",
      cue: "Coordinate bar stool fabrics and stone tops across your kitchen island and dining zone.",
    },
    {
      label: "Open-Plan Kitchen",
      title: "L-Shaped Kitchen",
      href: "/l-shaped-kitchen/",
      cue: "Position a 4- or 6-seater dining table neatly opposite an open L-shaped leg.",
    },
    {
      label: "Signature Service",
      title: "Modular Kitchens",
      href: "/modular-kitchen/",
      cue: "Explore carcass boards, shutter finishes, and hardware options for your kitchen.",
    },
    {
      label: "Living Spaces",
      title: "Custom Sofas",
      href: "/sofas/",
      cue: "Tie upholstery colors together across open-plan living and dining zones.",
    },
  ],
};