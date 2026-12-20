import heroImage from "@/assets/images/beds/hero.jpg";

import bed1 from "@/assets/images/beds/gallery-1.jpg";
import bed2 from "@/assets/images/beds/gallery-2.jpg";
import bed3 from "@/assets/images/beds/gallery-3.jpg";
import bed4 from "@/assets/images/beds/gallery-4.jpg";

export const bedData = {
  hero: {
    tag: "Custom Storage Beds — Delhi NCR",

    title: "Custom Hydraulic & Wooden Storage Beds in Delhi NCR",

    description:
      "Made-to-measure beds built with 18mm/19mm BWP/commercial plywood & HDHMR box structures, 100–150 kg hydraulic gas-lift pistons, anti-termite/borer treatment, and upholstered headboards in velvet, suede, bouclé, or leatherette.",

    image: heroImage,

    imageAlt: "Custom hydraulic storage bed with upholstered headboard in Delhi NCR",

    featured: {
      title: "Modern Storage Bed",
      subtitle: "Delhi NCR Residence",
    },
  },

  gallery: {
    tag: "Featured Collection",

    title: "Beautiful",

    italicWord: "Bedrooms",

    projects: [
      {
        title: "Hydraulic Storage Bed",
        location: "South Delhi",
        type: "King Size Bed",
        image: bed1,
      },
      {
        title: "Minimal Wooden Bed",
        location: "Noida",
        type: "Queen Size Bed",
        image: bed2,
      },
      {
        title: "Luxury Upholstered Bed",
        location: "Gurugram",
        type: "Premium Bedroom",
        image: bed3,
      },
      {
        title: "Box Storage Platform Bed",
        location: "Ghaziabad",
        type: "Queen Storage Bed",
        image: bed4,
      },
    ],
  },

  tables: [
    {
      title: "Indian Standard Bed Sizes &",
      italicWord: "Storage Configurations",
      ariaLabel: "Indian standard bed sizes and storage configurations",
      description:
        "Reference mattress footprints, storage access mechanisms, and minimum bedroom proportions to keep walkways clear around wardrobes and side tables.",
      columns: [
        "Bed Size / Type",
        "Standard Mattress Size",
        "Storage Mechanism",
        "Ideal Bedroom Fit",
      ],
      rows: [
        [
          "King Size Bed",
          "72×78 in (Standard) / 72×72 in",
          "Full hydraulic lift, twin box bays, or side drawers",
          "Master bedrooms (12×12 ft+) with 24–30 in side walkways",
        ],
        [
          "Queen Size Bed",
          "60×78 in (Standard) / 60×72 in",
          "Hydraulic lift or pull-out drawers where space allows",
          "2BHK/3BHK guest & secondary bedrooms (10×11 ft+)",
        ],
        [
          "Single Bed",
          "36×78 in",
          "Under-bed drawer storage or clean open frame",
          "Kids rooms, study-cum-guest rooms & compact studios",
        ],
        [
          "Hydraulic Gas-Lift Bed",
          "Available in King & Queen",
          "100–150 kg capacity twin gas pistons (effortless one-hand lift)",
          "Tight bedrooms where side swing/pull-out drawers are blocked",
        ],
        [
          "Pull-Out Drawer Bed",
          "Available in King, Queen & Single",
          "Telescopic soft-close side or footboard drawers",
          "Daily-access linens & clothing where 24 in side clearance exists",
        ],
        [
          "Platform Bed",
          "Custom King, Queen or low-profile",
          "Slatted ventilated base with minimal concealed frame",
          "Minimalist modern interiors prioritizing airy floor sightlines",
        ],
      ],
    },
  ],

  relatedLinks: [
    {
      label: "Bedroom Pairing",
      title: "Modular Wardrobes",
      href: "/wardrobes/",
      cue: "Coordinate headboard laminates, veneers, and wood tones with your wardrobe.",
    },
    {
      label: "Bedroom Media Wall",
      title: "Modern TV Panels",
      href: "/tv-panels/",
      cue: "Add a compact floating TV panel with concealed wiring opposite your bed.",
    },
    {
      label: "Living Spaces",
      title: "Custom Sofas",
      href: "/sofas/",
      cue: "Explore upholstery fabrics that match your cushioned headboard palette.",
    },
    {
      label: "Completed Work",
      title: "View Our Projects",
      href: "/projects/",
      cue: "See finished bedroom and full-home interiors across Delhi NCR.",
    },
  ],
};