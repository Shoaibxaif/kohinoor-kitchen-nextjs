import heroImage from "@/assets/images/wardrobe/hero.jpg";

//Image for Gallery section
import wardrobe1 from "@/assets/images/wardrobe/gallery-1.jpg";
import wardrobe2 from "@/assets/images/wardrobe/gallery-2.jpg";
import wardrobe3 from "@/assets/images/wardrobe/gallery-3.jpg";
import wardrobe4 from "@/assets/images/wardrobe/gallery-4.jpg";

//Image for storage solutions

//Image for Blueprint section

import blueprint from "@/assets/images/wardrobe/blueprint.jpg";




export const wardrobeData = {
  hero: {
    tag: "Modular Wardrobes — Ghaziabad & Delhi NCR",

    title: "Custom Modular Wardrobes in Ghaziabad & Delhi NCR",

    description:
      "Factory-manufactured sliding, hinged, and walk-in wardrobes built with 18mm HDHMR & BWP IS:710 plywood carcasses, Hettich/Hafele tracks, and custom organizers from our Ghaziabad showroom serving Delhi, Noida, Gurugram, and Faridabad.",

    image: heroImage,

    imageAlt: "Custom modular wardrobe with sliding shutters in Ghaziabad and Delhi NCR",

    stats: [
      {
        value: "6000+",
        label: "Wardrobes Installed",
      },
      {
        value: "18+",
        label: "Years Experience",
      },      {
        value: "100%",
        label: "Custom Design",
      },
    ],

    featured: {
      title: "Luxury Sliding Wardrobe",
      subtitle: "South Delhi Residence",
    },
  },

  blueprint: {
    title: "Inside a Smart Wardrobe",
    image: blueprint,

    description:
      "Every wardrobe is thoughtfully designed with dedicated storage zones to maximize space and improve organization.",

    points: [
      {
        title: "Hanging Space",
        description: "Long and short hanging sections for clothes.",
      },
      {
        title: "Adjustable Shelves",
        description: "Flexible shelving for folded garments.",
      },
      {
        title: "Soft-Close Drawers",
        description: "Smooth operation with premium hardware.",
      },
      {
        title: "Loft Storage",
        description: "Additional storage for seasonal items.",
      },
      {
        title: "Shoe Organizer",
        description: "Dedicated space for footwear.",
      },
      {
        title: "Accessory Section",
        description: "Jewellery, watches, belts, and ties.",
      },
    ],
  },

  storage: {
    title: "Smart Storage Solutions",

    items: [
      {
        title: "Trouser Pull-Out",
        image : wardrobe1,
        description:
          "Keep trousers neatly organized and wrinkle-free.",
      },
      {
        title: "Jewellery Organizer",
        image : wardrobe1,
        description:
          "Dedicated drawers for jewellery and accessories.",
      },
      {
        title: "Shoe Rack",
        image : wardrobe1,
        description:
          "Separate compartments for everyday footwear.",
      },
      {
        title: "Tie & Belt Holder",
        image : wardrobe1,
        description:
          "Easy access to accessories while maximizing space.",
      },
      {
        title: "Laundry Basket",
        image : wardrobe1,
        description:
          "Integrated pull-out basket for convenience.",
      },
      {
        title: "Loft Storage",
        image : wardrobe1,
        description:
          "Additional storage for luggage and seasonal items.",
      },
    ],
  },

  gallery: {
    tag: "Completed Projects",

    title: "Featured",

    italicWord: "Wardrobes",

    projects: [
      {
        title: "Luxury Sliding Wardrobe",
        location: "South Delhi",
        type: "Sliding Wardrobe",
        image: wardrobe1,
      },
      {
        title: "Modern Walk-in Wardrobe",
        location: "Noida",
        type: "Walk-in Wardrobe",
        image: wardrobe2,
      },
      {
        title: "Premium Hinged Wardrobe",
        location: "Gurugram",
        type: "Hinged Wardrobe",
        image: wardrobe3,
      },
      {
        title: "Fluted Glass Sliding Wardrobe",
        location: "Ghaziabad",
        type: "Showroom Custom Build",
        image: wardrobe4,
      },
    ],
  },

  tables: [
    {
      title: "Sliding vs. Hinged vs. Walk-In",
      italicWord: "Wardrobe Comparison",
      ariaLabel: "Sliding vs Hinged vs Walk-In wardrobe comparison",
      description:
        "Choose a wardrobe mechanism around bedroom floor clearance, shutter access, and loft requirements before selecting finishes.",
      columns: [
        "Wardrobe Type",
        "Door Clearance Needed",
        "Standard Depth",
        "Loft & Corner Fit",
        "Best Suited For",
      ],
      rows: [
        [
          "Sliding Wardrobe",
          "0 in outward swing (tracks run inline)",
          "24 inches (600 mm) internal + track allowance",
          "Supports overhead lofts; not ideal for L-corners",
          "Compact NCR apartments & tight bedside walkways",
        ],
        [
          "Hinged Wardrobe",
          "18–24 in clear swing in front of shutters",
          "24 inches (600 mm) standard hanging depth",
          "Full 90°–110° access; ideal for L-corners & matching lofts",
          "Master bedrooms wanting 100% visibility & easy upkeep",
        ],
        [
          "Walk-In Wardrobe",
          "36–42 in central dressing aisle minimum",
          "24 inches (600 mm) hanging; 16–18 in open shelves",
          "Floor-to-ceiling modular runs with island vanity option",
          "Spacious villas, builder floors & dedicated dressing rooms",
        ],
      ],
    },
    {
      title: "Carcass, Finish & Internal",
      italicWord: "Hardware Options",
      ariaLabel: "Wardrobe carcass, finish and internal hardware options",
      description:
        "Every wardrobe is built to handle Delhi NCR seasonal humidity with engineered core boards and branded sliding/soft-close hardware.",
      columns: [
        "Component",
        "Recommended Options",
        "Key Advantage",
      ],
      rows: [
        [
          "Carcass Core Board",
          "18mm HDHMR & BWP IS:710 marine plywood",
          "High moisture resistance, clean screw grip & long-term warp prevention",
        ],
        [
          "Shutter Finishes",
          "Fluted panels, lacquered glass, mirror, acrylic, matte laminate & PU paint",
          "Coordinates seamlessly with bed headboards, TV units & modular kitchens",
        ],
        [
          "Tracks & Hinges",
          "Hettich / Hafele sliding channels, soft-close dampers & concealed hinges",
          "Silent, wobble-free daily shutter glide rated for heavy full-height doors",
        ],
        [
          "Internal Organizers",
          "Trouser pull-outs, velvet jewellery trays, hydraulic pull-down hangers & motion-sensor LED strips",
          "Maximizes vertical storage and keeps folded garments & accessories visible",
        ],
      ],
    },
  ],

  relatedLinks: [
    {
      label: "Bedroom Pairing",
      title: "Custom Storage Beds",
      href: "/beds/",
      cue: "Match hydraulic storage bed laminates and wood tones with your wardrobe shutters.",
    },
    {
      label: "Signature Service",
      title: "Modular Kitchens",
      href: "/modular-kitchen/",
      cue: "Bundle kitchen and wardrobe manufacturing under one 3–4 week timeline.",
    },
    {
      label: "Living Spaces",
      title: "Modern TV Panels",
      href: "/tv-panels/",
      cue: "Carry fluted louver panels and warm LED accents across your home.",
    },
    {
      label: "Completed Work",
      title: "View Our Projects",
      href: "/projects/",
      cue: "Explore finished interiors across Ghaziabad, Noida, Delhi, Gurugram & Faridabad.",
    },
  ],
};
