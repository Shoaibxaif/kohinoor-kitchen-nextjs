import heroImage from "@/assets/images/tv-panel/hero.jpg";

import panel1 from "@/assets/images/tv-panel/gallery-1.jpg";
import panel2 from "@/assets/images/tv-panel/gallery-2.jpg";
import panel3 from "@/assets/images/tv-panel/gallery-3.jpg";

export const tvPanelData = {
  hero: {
    tag: "Custom TV Panels — Delhi NCR",

    title: "Custom Modern TV Panels & Wall Units in Delhi NCR",

    description:
      "Architectural entertainment walls crafted with WPC louvers, UV marble-look sheets, natural veneer + PU polish, matte laminate or acrylic, warm backlit LED profiles, concealed wiring with service access, floating base drawers, and side display niches.",

    image: heroImage,

    imageAlt: "Custom modern floating TV panel with fluted louvers and backlit LED in Delhi NCR",

    featured: {
      title: "Modern Entertainment Unit",
      subtitle: "South Delhi Residence",
    },
  },

  gallery: {
    tag: "Featured Collection",

    title: "Elegant",

    italicWord: "Entertainment Spaces",

    projects: [
      {
        title: "Floating TV Unit",
        location: "South Delhi",
        type: "Modern TV Panel",
        image: panel1,
      },
      {
        title: "Wood Finish TV Panel",
        location: "Noida",
        type: "Luxury Living Room",
        image: panel2,
      },
      {
        title: "Contemporary Entertainment Unit",
        location: "Gurugram",
        type: "Wall Mounted TV Panel",
        image: panel3,
      },
    ],
  },

  tables: [
    {
      title: "TV Screen Size vs.",
      italicWord: "Panel Width & Viewing Distance",
      ariaLabel: "TV screen size versus recommended panel width and viewing distance",
      description:
        "Balanced proportions prevent a TV from feeling cramped on the wall while keeping cables, soundbars, and floating consoles ergonomically aligned.",
      columns: [
        "TV Size",
        "Recommended Panel Width",
        "Ideal Viewing Distance",
        "Center Mounting Height",
      ],
      rows: [
        [
          "43\" TV",
          "5.5–6.5 ft backdrop (6.5–7.5 ft with side niches)",
          "5.5–6.5 ft from sofa edge",
          "~42 in eye-level center; floating console 12–16 in off floor",
        ],
        [
          "55\" TV",
          "7–8.5 ft backdrop with louver or UV sheet framing",
          "7–8 ft from sofa edge",
          "~42 in eye-level center; floating console 12–16 in off floor",
        ],
        [
          "65\" TV",
          "8.5–10 ft full feature wall with balanced side shelves",
          "8–9.5 ft from sofa edge",
          "~42 in eye-level center; floating console 12–16 in off floor",
        ],
        [
          "75\" TV",
          "10–12 ft architectural feature wall (reinforced backing)",
          "9.5–11.5 ft from sofa edge",
          "~42–44 in center; verify brick/plywood wall load anchoring",
        ],
      ],
    },
  ],

  relatedLinks: [
    {
      label: "Living Room Pairing",
      title: "Custom Sofas",
      href: "/sofas/",
      cue: "Size your sofa or L-shaped sectional to match ideal TV viewing distance.",
    },
    {
      label: "Coordinated Storage",
      title: "Modular Wardrobes",
      href: "/wardrobes/",
      cue: "Repeat WPC louvers, veneers, or matte laminates across bedrooms.",
    },
    {
      label: "Signature Service",
      title: "Modular Kitchens",
      href: "/modular-kitchen/",
      cue: "Align living room media wall tones with open-plan kitchen cabinetry.",
    },
    {
      label: "Completed Work",
      title: "View Our Projects",
      href: "/projects/",
      cue: "Explore completed TV units and full-home interiors in Delhi NCR.",
    },
  ],
};