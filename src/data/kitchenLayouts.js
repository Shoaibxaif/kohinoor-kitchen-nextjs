import { kitchenImages } from "./kitchenImages";
import {
  Home,
  LayoutGrid,
  Ruler,
  Boxes,
  Workflow,
  IndianRupee,
} from "lucide-react";

export const kitchenLayouts = {
  lShaped: {
    hero: {
      subtitle: "Luxury Modular Kitchens",
      title: "L-Shaped Modular Kitchen Design",
      description:
        "Discover premium L-shaped modular kitchens in Delhi NCR with smart corner storage, efficient workflow, and elegant finishes for modern homes.",
      image: kitchenImages.lShaped.hero,
      imageAlt: "Modern L-shaped modular kitchen with corner storage in Delhi NCR",
      buttonText: "Get Free Consultation",
      buttonLink: "/contact/",
    },

    quickFacts: {
      tag: "Quick Overview",
      title: "Everything At",
      italicWord: "A Glance",

      facts: [
        {
          icon: Home,
          label: "Best For",
          value: "Small to Large Homes",
          description: "Ideal for apartments, villas, and open kitchens.",
        },
        {
          icon: LayoutGrid,
          label: "Layout Type",
          value: "L-Shaped",
          description: "Efficient corner configuration.",
        },
        {
          icon: Boxes,
          label: "Storage",
          value: "High",
          description: "Maximum cabinet utilization.",
        },
        {
          icon: Workflow,
          label: "Workflow",
          value: "Excellent",
          description: "Optimized work triangle.",
        },
      ],
    },
    blueprint: {
      tag: "Kitchen Blueprint",

      title: "Understanding The",

      italicWord: "Layout",

      description:
        "The L-Shaped kitchen follows the classic work triangle, ensuring smooth movement between the sink, hob, and refrigerator while maximizing corner storage.",

      image: kitchenImages.lShaped.blueprint,
      imageAlt: "L-shaped modular kitchen layout blueprint showing work triangle",

      points: [
        {
          title: "Efficient Work Triangle",
          description:
            "Sink, hob, and refrigerator are positioned to reduce unnecessary movement while cooking.",
        },
        {
          title: "Smart Corner Utilization",
          description:
            "Dead corners can be converted into highly functional storage using Magic Corner or Carousel units.",
        },
        {
          title: "Open & Spacious Feel",
          description:
            "The layout naturally creates an open kitchen that connects beautifully with dining or living spaces.",
        },
        {
          title: "Flexible Appliance Placement",
          description:
            "Tall units, refrigerators, ovens, and pantry cabinets can be positioned without interrupting workflow.",
        },
      ],
    },

    specs: {
      tag: "Technical Specifications",
      title: "L-Shaped Dimensions &",
      italicWord: "Ergonomics",
      description:
        "Reference clearances and architectural dimensions we use when drafting L-shaped modular kitchens for Delhi NCR apartments and villas.",
      rows: [
        {
          label: "Recommended Area",
          value: "65–100+ sq.ft",
          note: "Comfortably fits two adjoining cabinet legs with open floor space in front.",
        },
        {
          label: "Counter Depth",
          value: "24 in / 600 mm",
          note: "Standard depth for built-in hobs, sinks, dishwashers, and base drawers.",
        },
        {
          label: "Work Triangle",
          value: "12–26 ft total",
          note: "Sum of distances connecting sink, hob, and refrigerator to minimize walking.",
        },
        {
          label: "Blind Corners",
          value: "1 corner — Magic Corner / Carousel",
          note: "Pair the single corner junction with a swing-out or rotating mechanism.",
        },
        {
          label: "Ideal For",
          value: "2BHK/3BHK apartments, villas & open kitchens",
          note: "Connects cleanly with dining areas or accommodates a future breakfast counter.",
        },
      ],
    },
    intro: {
      tag: "Why L-Shaped",
      title: "Designed For Better",
      italicWord: "Living",
      image: kitchenImages.lShaped.intro,
      description:
        "L-Shaped kitchens combine efficient workflow, intelligent storage, and timeless aesthetics for modern homes.",

      features: [
        "Efficient Work Triangle",
        "Maximum Corner Utilization",
        "Open Layout",
        "Premium Storage",
        "Easy Movement",
        "Future Ready",
      ],
    },

    benefits: {
      tag: "Benefits",
      title: "Why Homeowners",
      italicWord: "Love It",
      description:
        "Designed to maximize functionality without compromising aesthetics.",

      items: [
        {
          title: "Efficient Workflow",
          description:
            "The classic work triangle minimizes movement while cooking.",
        },
        {
          title: "Maximum Storage",
          description:
            "Smart corner cabinets and overhead units maximize every inch.",
        },
        {
          title: "Open & Spacious",
          description:
            "Keeps the kitchen visually open while providing ample workspace.",
        },
        {
          title: "Flexible Layout",
          description: "Perfect for apartments, villas, and open-plan homes.",
        },
        {
          title: "Modern Aesthetics",
          description:
            "A timeless layout that complements contemporary interiors.",
        },
        {
          title: "Future Ready",
          description: "Can easily accommodate an island or breakfast counter.",
        },
      ],
    },

    idealFor: {
      tag: "Perfect For",
      title: "Ideal For",
      italicWord: "Every Home",
      description:
        "A versatile kitchen layout suitable for different lifestyles and home sizes.",

      items: [
        {
          title: "Apartments",
          description: "Ideal for compact urban homes with limited space.",
        },
        {
          title: "Independent Houses",
          description: "Creates an efficient and elegant cooking environment.",
        },
        {
          title: "Open Kitchens",
          description: "Blends seamlessly with dining and living areas.",
        },
        {
          title: "Growing Families",
          description: "Provides comfortable cooking space for daily use.",
        },
      ],
    },

    gallery: {
      tag: "Featured Projects",
      title: "Inspired",
      italicWord: "Spaces",

      projects: [
        {
          title: "Luxury Matte Kitchen",
          location: "Delhi",
          image: kitchenImages.lShaped.gallery1,
        },
        {
          title: "Minimal White Kitchen",
          location: "Noida",
          image: kitchenImages.lShaped.gallery2,
        },
        {
          title: "Premium Wooden Kitchen",
          location: "Gurugram",
          image: kitchenImages.lShaped.gallery3,
        },
        {
          title: "Open Concept Kitchen",
          location: "Faridabad",
          image: kitchenImages.lShaped.gallery4,
        },
      ],
    },
    storage: {
      tag: "Smart Storage",

      title: "Intelligent",

      italicWord: "Solutions",

      description:
        "Targeted hardware for L-shaped layouts makes the single corner junction easy to reach while keeping daily cooking essentials organized along both walls.",

      items: [
        {
          title: "Magic Corner",
          image: kitchenImages.storage.magicCorner,
          description:
            "Swings deep blind-corner trays into the open walkway so heavy pressure cookers and kadhais along the L-junction never go unused.",
        },
        {
          title: "Tall Pantry Unit",
          image: kitchenImages.storage.pantry,
          description:
            "Anchored at the open end of one L-leg beside the refrigerator to keep bulk staples, pulses, and dry jars in one vertical column.",
        },
        {
          title: "Bottle Pull-Out",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Slotted right beside the hob along the cooking leg for instant one-hand access to cooking oils, ghee, vinegar, and spice jars.",
        },
        {
          title: "Cutlery Organizer",
          image: kitchenImages.storage.cutlery,
          description:
            "Shallow partitioned inserts fitted directly beneath the prep counter so knives, ladles, and daily spoons stay separated from prep splashes.",
        },
        {
          title: "Soft Close Drawers",
          image: kitchenImages.storage.softClose,
          description:
            "Full-extension damped drawer runs along the longer L-wing prevent slamming and keep stacked steel plates and bowls visible at a glance.",
        },
        {
          title: "Carousel Corner Unit",
          image: kitchenImages.storage.carousel,
          description:
            "D-shaped rotating trays suited to L-shaped base corners, giving effortless 270-degree access to mixers, tiffin boxes, and mixing bowls.",
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",
      title: "Everything You Need",
      italicWord: "To Know",

      items: [
        {
          question: "How much space is required for an L-shaped modular kitchen?",
          answer:
            "An L-shaped kitchen works well in 65–100+ sq.ft floor areas with two adjoining usable walls, standard 24-inch (600 mm) counter depth, and a total work triangle of 12–26 feet connecting the sink, hob, and refrigerator.",
        },
        {
          question: "Is an L-shaped kitchen ideal for Delhi NCR 2BHK and 3BHK apartments?",
          answer:
            "Yes. It is the most adaptable layout for open-plan 2BHK and 3BHK apartments across Delhi, Noida, Ghaziabad, Gurugram, and Faridabad because it hugs two walls, keeps the centre uncluttered, and opens smoothly toward the dining area.",
        },
        {
          question: "Should I place the hob or chimney in the corner of an L-shaped kitchen?",
          answer:
            "We generally advise keeping the hob and chimney centered on one straight leg rather than diagonally in the corner. Straight placement leaves comfortable elbow room, cleaner chimney ducting, and proper countertop landing space on both sides of the burners.",
        },
        {
          question: "Which materials perform best for an L-shaped modular kitchen?",
          answer:
            "We recommend BWP IS:710 marine plywood around the wet sink zone and calibrated HDHMR for dry base cabinets, drawers, and wall units. Both resist moisture, warping, and daily steam better than standard commercial plywood or raw MDF.",
        },
        {
          question: "What is the delivery timeline and warranty for an L-shaped kitchen?",
          answer:
            "Kohinoor Modular Kitchen completes factory manufacturing, delivery, and installation within 3–4 weeks from final design approval. Every project carries a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
        },
        {
          question: "What factors decide the cost of an L-shaped modular kitchen?",
          answer:
            "Final investment varies by the length of both L-legs (running feet), core board grade (HDHMR vs. BWP IS:710 plywood), shutter finish (laminate, acrylic, or PU), corner and drawer hardware tier, and internal storage accessories. Book a free site measurement for an itemized quote.",
        },
      ],
    },
    related: {
      alternatives: [
        {
          title: "U-Shaped Kitchen",
          href: "/u-shaped-kitchen/",
          cue: "you have 100+ sq.ft and three usable walls for maximum storage and multi-cook workspace.",
        },
        {
          title: "Parallel Kitchen",
          href: "/parallel-kitchen/",
          cue: "your kitchen is a narrow rectangular room (7.5–8.5 ft wide) leading to a utility balcony.",
        },
      ],
      interior: {
        title: "Custom Dining Furniture",
        href: "/dining-furniture/",
        cue: "Pair your open L-shaped kitchen with a coordinated dining table and seating set.",
      },
    },
  },
  uShaped: {
    hero: {
      subtitle: "Luxury Modular Kitchens",
      title: "U-Shaped Modular Kitchen Design",
      description:
        "Explore luxury U-shaped modular kitchens in Delhi NCR designed for maximum workspace, smart storage, and effortless cooking in large homes.",
      image: kitchenImages.uShaped.hero,
      imageAlt: "Spacious U-shaped modular kitchen with three-wall counters in Delhi NCR",
      buttonText: "Get Free Consultation",
      buttonLink: "/contact/",
    },
    quickFacts: {
      tag: "Quick Overview",
      title: "Everything At",
      italicWord: "A Glance",

      facts: [
        {
          icon: Home,
          label: "Best For",
          value: "Large Homes",
          description:
            "Perfect for spacious apartments, villas, and family homes.",
        },
        {
          icon: LayoutGrid,
          label: "Layout Type",
          value: "U-Shaped",
          description: "Three-sided countertop for maximum efficiency.",
        },
        {
          icon: Boxes,
          label: "Storage",
          value: "Very High",
          description: "Maximum cabinets and countertop space.",
        },
        {
          icon: Workflow,
          label: "Workflow",
          value: "Excellent",
          description: "Minimal movement with an optimized work triangle.",
        },
      ],
    },
    blueprint: {
      tag: "Kitchen Blueprint",

      title: "Understanding The",

      italicWord: "Layout",

      description:
        "The U-shaped kitchen surrounds the user on three sides, offering generous workspace, exceptional storage, and an uninterrupted cooking workflow.",

      image: kitchenImages.uShaped.blueprint,
      imageAlt: "U-shaped modular kitchen layout blueprint with three work zones",

      points: [
        {
          title: "Maximum Workspace",
          description:
            "Three countertops provide dedicated preparation, cooking, and cleaning zones.",
        },
        {
          title: "Exceptional Storage",
          description:
            "Multiple base and wall cabinets maximize storage capacity.",
        },
        {
          title: "Efficient Work Triangle",
          description:
            "Keeps the sink, hob, and refrigerator within comfortable reach.",
        },
        {
          title: "Perfect for Multiple Users",
          description:
            "Enough room for two or more people to cook simultaneously.",
        },
      ],
    },
    specs: {
      tag: "Technical Specifications",
      title: "U-Shaped Dimensions &",
      italicWord: "Ergonomics",
      description:
        "Clearance benchmarks for three-wall U-shaped kitchens so opposing drawers open freely and two cooks never collide.",
      rows: [
        {
          label: "Recommended Area",
          value: "100–120+ sq.ft",
          note: "Gives breathing room across all three connected countertop legs.",
        },
        {
          label: "Min. Width",
          value: "8 ft min; 10–12 ft ideal for 2 cooks",
          note: "Maintains comfortable aisle space between the two parallel arms of the U.",
        },
        {
          label: "Counter Depth",
          value: "24 in / 600 mm",
          note: "Accommodates built-in appliances, deep undermount sinks, and wide tandem drawers.",
        },
        {
          label: "Blind Corners",
          value: "2 corners — dual corner solutions",
          note: "Assign heavy cookware to one corner mechanism and dry appliances to the other.",
        },
        {
          label: "Ideal For",
          value: "Large families & frequent multi-cook homes",
          note: "Delivers dedicated wet, prep, and hot zones along three uninterrupted walls.",
        },
      ],
    },
    benefits: {
      tag: "Benefits",
      title: "Why Homeowners",
      italicWord: "Love It",

      description:
        "One of the most efficient layouts for serious home cooks and large families.",

      items: [
        {
          title: "Largest Countertop Area",
          description: "More preparation space than any other kitchen layout.",
        },
        {
          title: "Maximum Storage",
          description: "Ideal for storing cookware, groceries, and appliances.",
        },
        {
          title: "Highly Functional",
          description: "Everything remains within easy reach while cooking.",
        },
        {
          title: "Separate Work Zones",
          description:
            "Cooking, cleaning, and preparation happen independently.",
        },
        {
          title: "Luxury Appearance",
          description: "Creates a premium, fully equipped kitchen environment.",
        },
        {
          title: "Perfect for Families",
          description:
            "Comfortably accommodates multiple people working together.",
        },
      ],
    },
    storage: {
      tag: "Smart Storage",

      title: "Intelligent",

      italicWord: "Solutions",

      description:
        "Three connected walls demand balanced corner hardware and multi-zone organization so large families can cook simultaneously without clutter.",

      items: [
        {
          title: "Dual Corner Units (Magic Corner / LeMans)",
          image: kitchenImages.storage.magicCorner,
          description:
            "U-shaped kitchens have two deep corner junctions; pairing pull-out Magic Corner or kidney-shaped LeMans trays eliminates wasted dead space on both ends.",
        },
        {
          title: "Full-Height Pantry Tower",
          image: kitchenImages.storage.pantry,
          description:
            "Dedicated larder storage on the outer U-arm separates bulk flour drums, cereal dispensers, and backup groceries from active cooking counters.",
        },
        {
          title: "Spice & Oil Pull-Out",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Mounted on the central cooking arm so two cooks can grab masalas, oils, and sauces without crossing in front of the sink zone.",
        },
        {
          title: "Tiered Cutlery & Utensil Drawers",
          image: kitchenImages.storage.cutlery,
          description:
            "Wide partitioned trays hold full family dinnerware sets, serving spoons, and baking tools within a single reach of the prep counter.",
        },
        {
          title: "Deep Pot & Pan Drawers",
          image: kitchenImages.storage.softClose,
          description:
            "High-capacity soft-close runners built to carry heavy cast-iron tawas, stockpots, and pressure cookers across three-wall family cooking schedules.",
        },
        {
          title: "Corner Carousel System",
          image: kitchenImages.storage.carousel,
          description:
            "Revolving shelves in the secondary U-corner store rarely used festive serveware, idli steamers, and large casseroles neatly out of sight.",
        },
      ],
    },
    gallery: {
      tag: "Featured Projects",
      title: "Luxury",
      italicWord: "Spaces",

      projects: [
        {
          title: "Modern White U-Shaped Kitchen",
          location: "Delhi NCR",
          image: kitchenImages.uShaped.gallery1,
        },
        {
          title: "Premium Wooden Kitchen",
          location: "Delhi",
          image: kitchenImages.uShaped.gallery2,
        },
        {
          title: "Matte Grey Kitchen",
          location: "Gurugram",
          image: kitchenImages.uShaped.gallery3,
        },
        {
          title: "Luxury Family Kitchen",
          location: "Noida",
          image: kitchenImages.uShaped.gallery4,
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",

      title: "Everything You Need",

      italicWord: "To Know",

      items: [
        {
          question: "How much space is required for a U-shaped modular kitchen?",
          answer:
            "Plan for a minimum width of 8 feet (10–12 feet ideal for two cooks) and roughly 100–120+ sq.ft of floor area. This ensures opposing cabinet doors and deep drawers open comfortably without blocking the central walkway.",
        },
        {
          question: "Which Delhi NCR homes are best suited for a U-shaped kitchen?",
          answer:
            "U-shaped kitchens shine in spacious 3BHK/4BHK builder floors, independent houses, and joint-family homes in Noida, Gurugram, South Delhi, and Ghaziabad where heavy daily cooking and generous pantry capacity matter most.",
        },
        {
          question: "How should two cooks divide zones in a U-shaped layout?",
          answer:
            "Assign each arm of the U a dedicated role: wet sink/dishwasher cleanup on one wing, primary hob and spice pull-outs on the central wall, and dry prep plus tall pantry/oven towers on the opposite wing so two people never cross paths.",
        },
        {
          question: "Which carcass materials last longest in a U-shaped kitchen?",
          answer:
            "For three-wall kitchens with heavy storage loads, pair BWP IS:710 marine plywood in wet under-sink and dishwasher cabinets with calibrated HDHMR across dry drawers and overhead units for superior screw-holding and moisture protection.",
        },
        {
          question: "How long does U-shaped kitchen installation take and what is the warranty?",
          answer:
            "From approved 3D drawings to completed installation, our team delivers within 3–4 weeks. Every U-shaped kitchen is protected by a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
        },
        {
          question: "Why does the budget vary across U-shaped modular kitchens?",
          answer:
            "Because U-shaped kitchens use three walls and two corners, total investment depends on cabinet running feet, dual corner hardware selection, carcass board (HDHMR vs. BWP IS:710), shutter finish, and brand of soft-close channels. Request a free site survey for an itemized estimate.",
        },
      ],
    },
    related: {
      alternatives: [
        {
          title: "L-Shaped Kitchen",
          href: "/l-shaped-kitchen/",
          cue: "your kitchen is under 100 sq.ft or you want an open side leading to a dining area.",
        },
        {
          title: "Parallel Kitchen",
          href: "/parallel-kitchen/",
          cue: "a utility balcony door interrupts the third wall, leaving two facing runs.",
        },
      ],
      interior: {
        title: "Custom Modular Wardrobes",
        href: "/wardrobes/",
        cue: "Carry the same factory-finished laminate, acrylic, or PU palette into your bedrooms.",
      },
    },
  },
  parallel: {
    hero: {
      subtitle: "Luxury Modular Kitchens",
      title: "Parallel Modular Kitchen Design",
      description:
        "Upgrade to a functional parallel modular kitchen in Delhi NCR with dual work zones, optimized storage, and a sleek modern finish for compact homes.",
      image: kitchenImages.parallel.hero,
      imageAlt: "Contemporary parallel galley modular kitchen in Delhi NCR",
      buttonText: "Get Free Consultation",
      buttonLink: "/contact/",
    },
    quickFacts: {
      tag: "Quick Overview",
      title: "Everything At",
      italicWord: "A Glance",

      facts: [
        {
          icon: Home,
          label: "Best For",
          value: "Apartments & Villas",
          description: "Perfect for narrow and rectangular kitchen spaces.",
        },
        {
          icon: LayoutGrid,
          label: "Layout Type",
          value: "Parallel",
          description: "Two parallel countertops facing each other.",
        },
        {
          icon: Boxes,
          label: "Storage",
          value: "Very High",
          description: "Cabinets on both sides maximize storage capacity.",
        },
        {
          icon: Workflow,
          label: "Workflow",
          value: "Excellent",
          description: "Minimal walking distance between work zones.",
        },
      ],
    },
    blueprint: {
      tag: "Kitchen Blueprint",

      title: "Understanding The",

      italicWord: "Layout",

      description:
        "The parallel kitchen layout features two opposing countertops that create an efficient work triangle while maximizing storage and countertop space.",

      image: kitchenImages.parallel.blueprint,
      imageAlt: "Parallel modular kitchen layout blueprint showing opposing counters",

      points: [
        {
          title: "Dual Workstations",
          description:
            "Separate preparation and cooking areas improve efficiency.",
        },
        {
          title: "Optimized Workflow",
          description:
            "The sink, hob, and refrigerator remain within easy reach.",
        },
        {
          title: "Maximum Storage",
          description:
            "Cabinets on both sides provide exceptional storage capacity.",
        },
        {
          title: "Ideal for Compact Spaces",
          description:
            "Perfect for apartments and homes with narrow kitchen layouts.",
        },
      ],
    },
    specs: {
      tag: "Technical Specifications",
      title: "Parallel Dimensions &",
      italicWord: "Ergonomics",
      description:
        "Standard galley clearances designed for rectangular NCR builder flats so opposing counters work smoothly with utility doors.",
      rows: [
        {
          label: "Recommended Width",
          value: "7.5–8.5 ft total width",
          note: "Accounts for two opposing 2-foot counters plus a comfortable central corridor.",
        },
        {
          label: "Aisle Clearance",
          value: "3.5–4.5 ft between counters; 3 ft min",
          note: "Ensures opposing drawers, dishwasher doors, and utility passages remain accessible.",
        },
        {
          label: "Counter Depth",
          value: "24 in / 600 mm",
          note: "Standard depth along both wet cleaning and dry cooking runs.",
        },
        {
          label: "Blind Corners",
          value: "0 corners — 100% linear cabinetry",
          note: "Every inch of base cabinet width becomes usable full-extension drawer space.",
        },
        {
          label: "Ideal For",
          value: "Narrow/rectangular Delhi NCR, Noida & Ghaziabad 2BHK/3BHK builder flats with utility balcony access",
          note: "Keeps cross-ventilation clear between entry door and balcony window.",
        },
      ],
    },
    storage: {
      tag: "Smart Storage",

      title: "Intelligent",

      italicWord: "Solutions",

      description:
        "With zero blind corners, parallel kitchens channel every bit of hardware budget into linear tandem drawers, moisture-safe under-sink units, and appliance garages.",

      items: [
        {
          title: "Tandem Box Drawers",
          image: kitchenImages.storage.softClose,
          description:
            "Full-width steel-sided deep drawers on the dry cooking run organize pressure cookers, kadhais, and dinner plates without bending into deep shelves.",
        },
        {
          title: "Under-Sink Pull-Out Unit",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Water-resistant pull-out caddies fitted beneath the wet counter keep dishwashing liquids, scrubbers, and garbage liners dry and accessible.",
        },
        {
          title: "Tall Pantry Column",
          image: kitchenImages.storage.pantry,
          description:
            "Positioned near the kitchen entry end of the dry wall to hold packaged groceries, snacks, and tall bottles without crowding the central aisle.",
        },
        {
          title: "Slim Bottle Pull-Out",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Tucked immediately beside the cooktop on the dry run so cooking oils, pickles, and condiment jars sit clear of wet prep splashes.",
        },
        {
          title: "Cutlery & Plate Organizer",
          image: kitchenImages.storage.cutlery,
          description:
            "Divided drawer trays paired across opposing walls let clean tableware unload directly from the sink side to the dry storage bank.",
        },
        {
          title: "Rolling Shutter Appliance Garage",
          image: kitchenImages.storage.pantry,
          description:
            "Tambour counter unit hides mixers, toasters, and air fryers behind a vertical shutter, keeping narrow galley countertops uncluttered.",
        },
      ],
    },
    benefits: {
      tag: "Benefits",

      title: "Why Homeowners",

      italicWord: "Love It",

      description:
        "One of the most practical kitchen layouts, designed for efficiency, organization, and everyday convenience.",

      items: [
        {
          title: "Efficient Workflow",
          description:
            "Opposite counters reduce unnecessary movement while cooking.",
        },
        {
          title: "Ample Counter Space",
          description:
            "Dedicated areas for preparation, cooking, and cleaning.",
        },
        {
          title: "Maximum Storage",
          description:
            "Base and wall cabinets on both sides provide abundant storage.",
        },
        {
          title: "Easy Organization",
          description:
            "Separate work zones keep the kitchen neat and clutter-free.",
        },
        {
          title: "Modern Appearance",
          description:
            "Creates a clean, symmetrical, and contemporary kitchen design.",
        },
        {
          title: "Suitable for Daily Cooking",
          description:
            "Perfect for families who cook frequently and need efficient space.",
        },
      ],
    },
    gallery: {
      tag: "Featured Projects",

      title: "Elegant",

      italicWord: "Interiors",

      projects: [
        {
          title: "Modern White Parallel Kitchen",
          location: "Delhi NCR",
          image: kitchenImages.parallel.gallery1,
        },
        {
          title: "Premium Wooden Parallel Kitchen",
          location: "Delhi",
          image: kitchenImages.parallel.gallery2,
        },
        {
          title: "Matte Grey Parallel Kitchen",
          location: "Gurugram",
          image: kitchenImages.parallel.gallery3,
        },
        {
          title: "Luxury Contemporary Kitchen",
          location: "Noida",
          image: kitchenImages.parallel.gallery4,
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",

      title: "Everything You Need",

      italicWord: "To Know",

      items: [
        {
          question: "How wide should a parallel (galley) modular kitchen be?",
          answer:
            "Plan for 7.5–8.5 feet of total kitchen width: two opposing 2-foot (600 mm) counters with 3.5–4.5 feet of aisle clearance between them (3 feet minimum for a single cook).",
        },
        {
          question: "Why is a parallel layout popular in Noida, Ghaziabad, and Delhi flats?",
          answer:
            "Most 2BHK and 3BHK builder apartments in Noida Extension, Indirapuram, Vaishali, and Delhi have rectangular kitchens ending at a utility balcony door. A parallel layout maximizes cabinetry on both walls while preserving natural light and ventilation.",
        },
        {
          question: "How should wet/dry zones and balcony door clearance be planned?",
          answer:
            "Keep the sink, RO purifier, and dishwasher along the wet wall, and place the hob, chimney, and tall pantry on the opposing dry wall. Leave at least 18–24 inches clear near the utility balcony door swing so sliding or hinged panels never strike drawer handles.",
        },
        {
          question: "Which boards prevent swelling along the wet wall of a parallel kitchen?",
          answer:
            "Use BWP IS:710 marine plywood for the entire wet sink counter and base cabinets, and HDHMR or BWP plywood for the dry cooking run. Sealed PVC edge-banding prevents moisture creep around sinks and dishwasher vents.",
        },
        {
          question: "What is the completion time and warranty for a parallel modular kitchen?",
          answer:
            "Factory production, delivery, and installation are completed in 3–4 weeks after final 3D sign-off. Every parallel kitchen includes a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
        },
        {
          question: "What affects the budget of a parallel modular kitchen?",
          answer:
            "With zero expensive corner fittings needed, your itemized quote focuses on total running feet on both walls, core board (HDHMR vs. BWP IS:710), shutter finish, tandem drawer hardware brand, and add-ons like rolling shutter garages. Book a free measurement for an exact quote.",
        },
      ],
    },
    related: {
      alternatives: [
        {
          title: "L-Shaped Kitchen",
          href: "/l-shaped-kitchen/",
          cue: "you prefer an open-plan wall linking directly into your living or dining room.",
        },
        {
          title: "Straight Kitchen",
          href: "/straight-kitchen/",
          cue: "your room width is under 7 feet and can only fit cabinetry comfortably on one wall.",
        },
      ],
      interior: {
        title: "Custom Modular Wardrobes",
        href: "/wardrobes/",
        cue: "Streamline storage across your 2BHK or 3BHK flat with matching bedroom wardrobes.",
      },
    },
  },
  island: {
    hero: {
      subtitle: "Luxury Modular Kitchens",

      title: "Island Modular Kitchen Design",

      description:
        "Create a luxurious island modular kitchen in Delhi NCR with a central workspace, premium storage, and stylish open-plan living for modern homes.",

      image: kitchenImages.island.hero,
      imageAlt: "Luxury open-plan island modular kitchen in Delhi NCR",

      buttonText: "Get Free Consultation",

      buttonLink: "/contact/",
    },
    quickFacts: {
      tag: "Quick Overview",

      title: "Everything At",

      italicWord: "A Glance",

      facts: [
        {
          icon: Home,
          label: "Best For",
          value: "Luxury Villas",
          description: "Perfect for spacious homes and open-plan living.",
        },
        {
          icon: LayoutGrid,
          label: "Layout Type",
          value: "Island Kitchen",
          description: "Central island with surrounding workspace.",
        },
        {
          icon: Boxes,
          label: "Storage",
          value: "Maximum",
          description: "Island cabinets add significant storage.",
        },
        {
          icon: Workflow,
          label: "Lifestyle",
          value: "Luxury Living",
          description: "Cooking, dining, and entertaining together.",
        },
      ],
    },
    blueprint: {
      tag: "Kitchen Blueprint",

      title: "Understanding The",

      italicWord: "Layout",

      description:
        "The island kitchen introduces a multifunctional central workspace while maintaining an efficient work triangle around the sink, hob, and refrigerator.",

      image: kitchenImages.island.blueprint,
      imageAlt: "Island modular kitchen layout blueprint with central workspace",

      points: [
        {
          title: "Central Island Workspace",
          description:
            "Provides additional preparation, serving, and dining space.",
        },
        {
          title: "Efficient Work Triangle",
          description:
            "The sink, cooktop, and refrigerator remain easily accessible.",
        },
        {
          title: "Perfect for Entertaining",
          description:
            "Guests can interact while cooking without interrupting workflow.",
        },
        {
          title: "Additional Storage",
          description:
            "The island incorporates deep drawers and hidden cabinets.",
        },
      ],
    },
    specs: {
      tag: "Technical Specifications",
      title: "Island Dimensions &",
      italicWord: "Ergonomics",
      description:
        "Critical clearance, seating overhang, and MEP service checks required before adding a freestanding central island.",
      rows: [
        {
          label: "Recommended Area",
          value: "150+ sq.ft / 12×12 ft+",
          note: "Minimum footprint to comfortably support perimeter runs plus a usable island block.",
        },
        {
          label: "Island Clearance",
          value: "3–4 ft / 36–48 in on all sides",
          note: "Allows smooth walk-around circulation and full oven/dishwasher door clearance.",
        },
        {
          label: "Seating Overhang",
          value: "12–15 in knee space for bar stools",
          note: "Creates comfortable breakfast or entertaining seating without bumping knees.",
        },
        {
          label: "Services Check",
          value: "Island chimney/downdraft ducting + concealed floor plumbing/electrical",
          note: "Route drain pipes, water supply, and power conduits under floor tiling before cabinetry.",
        },
        {
          label: "Ideal For",
          value: "Open-plan villas & luxury apartments in South Delhi, Gurugram & Noida",
          note: "Transforms the kitchen into a social centerpiece overlooking dining and living areas.",
        },
      ],
    },
    benefits: {
      tag: "Benefits",

      title: "Why Homeowners",

      italicWord: "Love It",

      description:
        "A statement kitchen that combines luxury aesthetics with exceptional functionality.",

      items: [
        {
          title: "Luxury Appearance",
          description: "Creates a premium centerpiece for modern homes.",
        },
        {
          title: "More Counter Space",
          description: "Ideal for meal preparation and serving.",
        },
        {
          title: "Extra Storage",
          description: "The island provides additional drawers and cabinets.",
        },
        {
          title: "Perfect for Socializing",
          description:
            "Family and guests can gather around the island comfortably.",
        },
        {
          title: "Flexible Seating",
          description:
            "Can be designed as a breakfast counter or dining extension.",
        },
        {
          title: "Highly Functional",
          description:
            "Supports cooking, dining, working, and entertaining in one space.",
        },
      ],
    },
    storage: {
      tag: "Smart Storage",

      title: "Intelligent",

      italicWord: "Solutions",

      description:
        "Freestanding islands shine when paired with wide-access deep drawers, integrated power points, and showcase crockery cabinetry along the back wall.",

      items: [
        {
          title: "Island Deep Drawers",
          image: kitchenImages.storage.softClose,
          description:
            "Double-sided full-extension drawers built directly into the central island hold mixing bowls, serving platters, and everyday table linens within reach of guests.",
        },
        {
          title: "Concealed Pop-Up Electrical Sockets",
          image: kitchenImages.storage.cutlery,
          description:
            "Flush countertop power towers rise only when needed for blenders, espresso machines, or laptop charging, keeping the stone waterfall island seamless.",
        },
        {
          title: "Tall Pantry Unit",
          image: kitchenImages.storage.pantry,
          description:
            "Built-in larder cabinets recessed along the perimeter wall pair seamlessly with built-in ovens and refrigerators to keep the open island visually light.",
        },
        {
          title: "Bottle Pull-Out",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Integrated beside a wet or cooking island module to neatly organize olive oils, marinades, and entertaining bar syrups below countertop sightlines.",
        },
        {
          title: "Cutlery Organizer",
          image: kitchenImages.storage.cutlery,
          description:
            "Custom-fitted walnut or acrylic dividers positioned facing the dining side streamline table setting with flatware, napkins, and serving tongs.",
        },
        {
          title: "Crockery & Display Cabinetry",
          image: kitchenImages.island.gallery2,
          description:
            "Tinted-glass backlit wall units behind the island showcase fine porcelain, wine glassware, and artisanal ceramics visible from the living room.",
        },
      ],
    },
    gallery: {
      tag: "Featured Projects",

      title: "Luxury",

      italicWord: "Interiors",

      projects: [
        {
          title: "Modern White Island Kitchen",
          location: "Delhi NCR",
          image: kitchenImages.island.gallery1,
        },
        {
          title: "Walnut Luxury Island Kitchen",
          location: "Delhi",
          image: kitchenImages.island.gallery2,
        },
        {
          title: "Contemporary Black Island Kitchen",
          location: "Gurugram",
          image: kitchenImages.island.gallery3,
        },
        {
          title: "Luxury Open-Plan Kitchen",
          location: "Noida",
          image: kitchenImages.island.gallery4,
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",

      title: "Everything You Need",

      italicWord: "To Know",

      items: [
        {
          question: "How much floor space does an island modular kitchen need?",
          answer:
            "Allow 3 to 4 feet (36–48 inches) of clearance on all sides of the central island. In practice, island layouts work comfortably in kitchens of roughly 150+ sq.ft (12×12 ft or larger) or open-plan living-dining spaces.",
        },
        {
          question: "Which Delhi NCR properties fit an island kitchen best?",
          answer:
            "Island kitchens are ideal for open-plan villas, penthouses, farmhouses, and luxury apartments in South Delhi, Gurugram, and Noida where the kitchen flows naturally into entertaining and dining zones.",
        },
        {
          question: "What plumbing, chimney ducting, and seating overhang checks apply to an island?",
          answer:
            "If placing a hob on the island, plan ceiling-mounted island chimney or downdraft extraction ducting through the false ceiling or floor before tiling. For an island sink, route concealed water and drain lines under the flooring. For casual stool seating, extend the stone countertop by 12–15 inches for comfortable knee clearance.",
        },
        {
          question: "Which carcass boards and finishes suit luxury island cabinetry?",
          answer:
            "We recommend BWP IS:710 marine plywood for island sink modules and HDHMR for dry fluted or routed island fronts, finished in seamless PU paint, high-gloss acrylic, or anti-fingerprint matte laminate.",
        },
        {
          question: "What is the delivery timeline and warranty for an island kitchen?",
          answer:
            "Factory manufacturing, delivery, and precision on-site installation take 3–4 weeks from final design sign-off (coordinated after civil flooring/MEP lines are ready). Projects include a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
        },
        {
          question: "What determines the investment for an island modular kitchen?",
          answer:
            "Budget depends on perimeter plus island running feet, stone overhang/waterfall detailing, core board grade (HDHMR vs. BWP IS:710), shutter finish (PU/acrylic/fluted), German hardware tier, and integrated electrical/display modules. Schedule a site visit for an itemized quotation.",
        },
      ],
    },
    related: {
      alternatives: [
        {
          title: "U-Shaped Kitchen",
          href: "/u-shaped-kitchen/",
          cue: "you want maximum three-wall storage inside a dedicated room under 150 sq.ft.",
        },
        {
          title: "L-Shaped Kitchen",
          href: "/l-shaped-kitchen/",
          cue: "you want an open-plan feel without running concealed floor plumbing or ceiling ducting.",
        },
      ],
      interior: {
        title: "Custom Dining Furniture",
        href: "/dining-furniture/",
        cue: "Coordinate island stools and finishes with a bespoke dining table overlooking your kitchen.",
      },
    },
  },
  straight: {
    hero: {
      subtitle: "Luxury Modular Kitchens",

      title: "Straight Modular Kitchen Design",

      description:
        "Choose a space-saving straight modular kitchen in Delhi NCR for compact homes, smart vertical storage, and a clean contemporary style.",

      image: kitchenImages.straight.hero,
      imageAlt: "Compact single-wall straight modular kitchen in Delhi NCR",

      buttonText: "Get Free Consultation",

      buttonLink: "/contact/",
    },
    quickFacts: {
      tag: "Quick Overview",

      title: "Everything At",

      italicWord: "A Glance",

      facts: [
        {
          icon: Home,
          label: "Best For",
          value: "Apartments & Studios",
          description: "Ideal for compact homes and urban living.",
        },
        {
          icon: LayoutGrid,
          label: "Layout Type",
          value: "Straight",
          description: "Single-wall modular kitchen.",
        },
        {
          icon: Boxes,
          label: "Storage",
          value: "Moderate",
          description: "Optimized vertical storage solutions.",
        },
        {
          icon: Workflow,
          label: "Workflow",
          value: "Simple",
          description: "Everything within a single linear workspace.",
        },
      ],
    },
    blueprint: {
      tag: "Kitchen Blueprint",

      title: "Understanding The",

      italicWord: "Layout",

      description:
        "A straight kitchen arranges all cabinets, appliances, and workstations along a single wall, creating a clean, efficient, and space-saving cooking environment.",

      image: kitchenImages.straight.blueprint,
      imageAlt: "Straight single-wall modular kitchen layout blueprint",

      points: [
        {
          title: "Single Wall Layout",
          description:
            "All kitchen elements are aligned on one wall for maximum space efficiency.",
        },
        {
          title: "Easy Workflow",
          description:
            "Cooking, preparation, and cleaning zones are organized in a continuous sequence.",
        },
        {
          title: "Smart Vertical Storage",
          description:
            "Wall cabinets and tall units maximize storage without occupying additional floor space.",
        },
        {
          title: "Ideal for Compact Homes",
          description:
            "A practical solution for apartments, studios, and open-plan living spaces.",
        },
      ],
    },
    specs: {
      tag: "Technical Specifications",
      title: "Straight Dimensions &",
      italicWord: "Ergonomics",
      description:
        "Linear planning rules that pack maximum prep space and vertical storage onto a single continuous apartment wall.",
      rows: [
        {
          label: "Recommended Wall Length",
          value: "8–10+ ft continuous wall",
          note: "Minimum comfortable stretch to fit refrigerator, sink, prep counter, and hob in line.",
        },
        {
          label: "Work Sequence",
          value: "Refrigerator → Sink/Prep → Hob",
          note: "Linear flow mirrors grocery unloading, washing, chopping, and cooking steps.",
        },
        {
          label: "Counter Depth",
          value: "24 in / 600 mm",
          note: "Standard depth keeps the walkway beside the single wall open and uncluttered.",
        },
        {
          label: "Blind Corners",
          value: "0 corners — vertical loft optimization",
          note: "Invest saved corner budgets into full-height lofts and slim pull-outs instead.",
        },
        {
          label: "Ideal For",
          value: "Compact 1BHK apartments, studio flats & open-plan living",
          note: "Clean single-elevation façade blends seamlessly into compact urban living rooms.",
        },
      ],
    },
    storage: {
      tag: "Smart Storage",

      title: "Intelligent",

      italicWord: "Solutions",

      description:
        "Straight kitchens skip corner hardware entirely and reclaim cubic volume vertically with lofts, mid-way rails, and slim single-wall pull-outs.",

      items: [
        {
          title: "Ceiling-Height Loft Cabinets",
          image: kitchenImages.storage.pantry,
          description:
            "Double-stack overhead cabinets right up to the ceiling slab to stow suitcases, bulk grains, and occasional cookware out of daily sight.",
        },
        {
          title: "Mid-Way Hanging Organizer & Wicker Baskets",
          image: kitchenImages.storage.cutlery,
          description:
            "Stainless mid-way backsplash rails free the narrow counter from ladle holders, paired with breathable wicker baskets below for onions and potatoes.",
        },
        {
          title: "Narrow Tall Pantry",
          image: kitchenImages.storage.pantry,
          description:
            "Slim 12- to 18-inch pull-out column tucked beside the refrigerator turns a tight end gap into high-capacity dry grocery shelving.",
        },
        {
          title: "Compact Bottle Pull-Out",
          image: kitchenImages.storage.bottlePullout,
          description:
            "Space-saving wire rack wedged next to the two- or three-burner hob keeps daily cooking oils and spice jars off the limited prep slab.",
        },
        {
          title: "Single-Wall Cutlery Drawer",
          image: kitchenImages.storage.cutlery,
          description:
            "Multi-compartment insert stacked neatly inside the central prep bay puts knives, spoons, and plates between the sink and stove.",
        },
        {
          title: "Under-Sink Pull-Out & Waste Bin",
          image: kitchenImages.storage.softClose,
          description:
            "Compact dual-bin door-mounted rack and detergent caddy inside the sink cabinet keeps studio floors free of standalone trash cans.",
        },
      ],
    },
    benefits: {
      tag: "Benefits",

      title: "Why Homeowners",

      italicWord: "Love It",

      description:
        "A clean, practical kitchen layout that makes the most of limited space without compromising functionality.",

      items: [
        {
          title: "Space Saving",
          description:
            "Perfect for compact homes where every square foot matters.",
        },
        {
          title: "Simple Workflow",
          description:
            "Everything is positioned within easy reach along one wall.",
        },
        {
          title: "Modern Appearance",
          description:
            "Creates a sleek, uncluttered look that complements contemporary interiors.",
        },
        {
          title: "Affordable",
          description:
            "Requires fewer cabinets and countertops than larger layouts.",
        },
        {
          title: "Easy Maintenance",
          description:
            "A linear layout makes cleaning and maintenance quick and convenient.",
        },
        {
          title: "Open Living",
          description:
            "Blends seamlessly with dining and living spaces in open-plan homes.",
        },
      ],
    },
    gallery: {
      tag: "Featured Projects",

      title: "Elegant",

      italicWord: "Designs",

      projects: [
        {
          title: "Modern White Straight Kitchen",
          location: "Delhi NCR",
          image: kitchenImages.straight.gallery1,
        },
        {
          title: "Premium Wooden Straight Kitchen",
          location: "Delhi",
          image: kitchenImages.straight.gallery2,
        },
        {
          title: "Minimal Grey Straight Kitchen",
          location: "Gurugram",
          image: kitchenImages.straight.gallery3,
        },
        {
          title: "Luxury Compact Kitchen",
          location: "Noida",
          image: kitchenImages.straight.gallery4,
        },
      ],
    },
    faq: {
      tag: "Frequently Asked Questions",

      title: "Everything You Need",

      italicWord: "To Know",

      items: [
        {
          question: "What wall length is needed for a straight modular kitchen?",
          answer:
            "Aim for at least 8–10+ feet of continuous wall length with 24-inch (600 mm) counter depth. Arrange appliances in a clear linear sequence — Refrigerator → Sink/Prep → Hob — with at least 18–24 inches of worktop space between sink and stove.",
        },
        {
          question: "Which Delhi NCR homes fit a straight single-wall kitchen best?",
          answer:
            "Straight layouts are ideal for 1BHK apartments, studio flats, compact builder units, office pantries, and open-plan living walls across Delhi, Noida, Ghaziabad, Gurugram, and Faridabad where floor space is tight.",
        },
        {
          question: "How can I maximize storage on a single kitchen wall?",
          answer:
            "Build vertically up to the ceiling with loft cabinets, add a slim mid-way hanging rail along the backsplash for daily spices and ladles, use deep drawer baskets below the hob, and fit breathable wicker baskets for vegetables.",
        },
        {
          question: "Which carcass boards and finishes suit a straight kitchen?",
          answer:
            "Use BWP IS:710 marine plywood under the wet sink zone and HDHMR for dry base drawers, wall cabinets, and lofts. Light matte laminates or reflective acrylic shutters help compact straight kitchens feel brighter and wider.",
        },
        {
          question: "What is the delivery timeline and warranty for a straight kitchen?",
          answer:
            "Kohinoor Modular Kitchen delivers factory manufacturing, transport, and installation within 3–4 weeks of final design approval. Every kitchen carries a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
        },
        {
          question: "What factors drive the cost of a straight modular kitchen?",
          answer:
            "With just one wall and zero corner mechanisms, cost is guided primarily by wall running feet, whether ceiling-height lofts are added, carcass board grade (HDHMR vs. BWP IS:710), shutter finish, and drawer hardware brand. Schedule a free site measurement for an itemized quotation.",
        },
      ],
    },
    related: {
      alternatives: [
        {
          title: "Parallel Kitchen",
          href: "/parallel-kitchen/",
          cue: "you have 7.5–8.5 ft width and an opposing wall available to double storage capacity.",
        },
        {
          title: "L-Shaped Kitchen",
          href: "/l-shaped-kitchen/",
          cue: "an adjoining wall opens up to give a dedicated corner and prep return.",
        },
      ],
      interior: {
        title: "Custom Modular Wardrobes",
        href: "/wardrobes/",
        cue: "Extend vertical floor-to-ceiling storage across compact bedrooms in the same finish.",
      },
    },
  },
  };
