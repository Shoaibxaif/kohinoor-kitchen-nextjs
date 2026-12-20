import heroImage from "@/assets/images/sofas/hero.jpg";

import sofa1 from "@/assets/images/sofas/gallery-1.jpg";
import sofa2 from "@/assets/images/sofas/gallery-2.jpg";
import sofa3 from "@/assets/images/sofas/gallery-3.jpg";

export const sofaData = {
  hero: {
    tag: "Custom Sofas — Delhi NCR",

    title: "Custom Sofas & L-Shaped Sectionals in Delhi NCR",

    description:
      "Handcrafted seating built on seasoned solid wood frames (Teak/Marandi/Sal) with 40-density HR foam, pocket springs or elastic webbing, and Delhi NCR climate-friendly stain-resistant fabrics, leatherette, or genuine leather.",

    image: heroImage,

    imageAlt: "Custom L-shaped sectional sofa with high-density cushioning in Delhi NCR",

    featured: {
      title: "Contemporary L-Shaped Sofa",
      subtitle: "Delhi NCR Residence",
    },
  },

  gallery: {
    tag: "Featured Collection",

    title: "Elegant",

    italicWord: "Living Spaces",

    projects: [
      {
        title: "Modern L-Shaped Sofa",
        location: "South Delhi",
        type: "Sectional Sofa",
        image: sofa1,
      },
      {
        title: "Luxury Fabric Sofa",
        location: "Noida",
        type: "3-Seater Sofa",
        image: sofa2,
      },
      {
        title: "Premium Leather Sofa",
        location: "Gurugram",
        type: "Luxury Living Room",
        image: sofa3,
      },
    ],
  },

  tables: [
    {
      title: "Sofa Configurations &",
      italicWord: "Living Room Fit",
      ariaLabel: "Sofa configurations and living room fit table",
      description:
        "Select a seating layout around doorway alignment, TV viewing distance, and how many guests you host regularly.",
      columns: [
        "Configuration",
        "Seating Capacity",
        "Recommended Room Layout",
        "Best Use Case",
      ],
      rows: [
        [
          "3+1+1 Sofa Set",
          "5 Seater",
          "Traditional enclosed or formal drawing rooms",
          "Flexible armchair placement for conversation & formal hosting",
        ],
        [
          "3+2 Sofa Set",
          "5 Seater",
          "Square or wide rectangular living rooms",
          "Clean balanced seating facing a central coffee table & TV wall",
        ],
        [
          "L-Shaped Sectional (5–7 Seater)",
          "5–7 Seater",
          "Open-plan 2BHK/3BHK living-dining rooms",
          "Defines the lounge zone while maximizing corner seating",
        ],
        [
          "Sofa-Cum-Bed",
          "2–3 Seater (folds flat)",
          "Compact apartments, study rooms & guest rooms",
          "Dual-purpose everyday lounge & overnight guest sleeping",
        ],
        [
          "Accent / Lounge Seating",
          "1–2 Single Chairs",
          "Window nooks, reading corners & open foyers",
          "Adds texture, contrast color & extra seating without bulk",
        ],
      ],
    },
    {
      title: "Frame, Cushioning &",
      italicWord: "Upholstery Specifications",
      ariaLabel: "Sofa frame, cushioning and upholstery specifications",
      description:
        "Look beneath the fabric to judge how well a sofa will resist sagging, warping, and wear across humid summers and dusty winters.",
      columns: [
        "Layer",
        "Material Specification",
        "Durability & Comfort Benefit",
      ],
      rows: [
        [
          "Structural Frame",
          "Seasoned solid wood (Teak / Marandi / Sal)",
          "Resists seasonal warping, joint creaking & long-term frame flex",
        ],
        [
          "Seat Cushioning",
          "40-density HR (High Resilience) foam + pocket springs / elastic webbing",
          "Maintains bounce & lumbar support while preventing premature sagging",
        ],
        [
          "Back Support",
          "Contoured soft foam with siliconized fiberfill blend",
          "Balanced upright posture for hosting plus relaxed lounging comfort",
        ],
        [
          "Upholstery Options",
          "Stain-resistant / pet-friendly woven fabrics, leatherette & genuine leather",
          "Breathable for Delhi NCR summers, easy to spot-clean & wear-resistant",
        ],
      ],
    },
  ],

  relatedLinks: [
    {
      label: "Living Room Focus",
      title: "Modern TV Panels",
      href: "/tv-panels/",
      cue: "Pair your sofa orientation with the right panel width and viewing distance.",
    },
    {
      label: "Open-Plan Dining",
      title: "Custom Dining Sets",
      href: "/dining-furniture/",
      cue: "Coordinate chair upholstery and wood bases with your lounge seating.",
    },
    {
      label: "Signature Service",
      title: "Modular Kitchens",
      href: "/modular-kitchen/",
      cue: "Match open living finishes seamlessly with your adjacent kitchen.",
    },
    {
      label: "Completed Work",
      title: "View Our Projects",
      href: "/projects/",
      cue: "Browse finished Delhi NCR living rooms and turnkey homes.",
    },
  ],
};