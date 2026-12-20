import { tvPanelData } from "@/data/tvPanel";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import SpecTablesSection from "@/components/page-layout/SpecTablesSection";
import CompleteInteriors from "@/components/page-layout/CompleteInteriors";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";

import tvPanelImage from "@/assets/images/tv-panel/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

const pageTitle = "Custom Modern TV Panels Delhi NCR";
const pageDescription =
    "Discover custom TV panels in Delhi NCR with sleek design, hidden storage, and premium craftsmanship for modern interiors.";
const pageUrl = `${SITE.url}/tv-panels/`;
const socialImages = [
    {
        url: `${SITE.url}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${pageTitle}`,
    },
];

export const metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "TV panel design Delhi NCR",
        "custom TV unit Delhi",
        "wall mounted TV panel",
        "entertainment unit design",
        "luxury TV panel manufacturer",
    ],
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: "Premium custom TV panels in Delhi NCR crafted for modern entertainment spaces and smart storage.",
        url: pageUrl,
        siteName: SITE.name,
        type: "website",
        locale: "en_IN",
        images: socialImages,
    },
    twitter: {
        card: "summary_large_image",
        title: `${pageTitle} | ${SITE.name}`,
        description: pageDescription,
        images: socialImages,
    },
    alternates: {
        canonical: pageUrl,
    },
};

export default function TVPanelPage() {
    const { hero, gallery, tables, relatedLinks } = tvPanelData;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: "Custom Modern TV Panels & Wall Units in Delhi NCR",
                    serviceType: "Custom TV Panel Design, Manufacturing & Installation",
                    description: pageDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "TV Panels", url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(furnitureFaqs.tvPanels, pageUrl)} />
            <LayoutHero {...hero} />

            <AboutSection
                tag="Custom Entertainment Walls"
                title="Architectural Finishes &"
                italicWord="Clean Wiring"
                description="Designed around your exact screen size, soundbar, and sofa distance, our custom TV walls combine WPC louvers, UV marble-look sheets, natural veneer with PU polish, matte laminate, or acrylic — finished with warm backlit LED profiles, reinforced wall mounting, concealed wire channels with service access, floating base console drawers, and side display niches."
                image={tvPanelImage}
                imageAlt="Custom modern floating TV wall unit with WPC louvers and warm LED lighting"
                points={[
                    "WPC Louvers, Fluted Panels & UV Marble-Look Sheets",
                    "Natural Veneer + PU Polish, Matte Laminate & Acrylic",
                    "Warm Backlit LED Profile Lighting Channels",
                    "Concealed Wire & Set-Top-Box Routing With Service Access",
                    "Floating Base Console Drawers & Side Display Niches",
                    "Reinforced Wall-Load Backing for 65\" & 75\" TVs",
                ]}
            />

            <SpecTablesSection
                tag="TV Wall Planning Guide"
                title="Screen Size vs."
                italicWord="Panel Width & Viewing"
                description="Use these standard viewing distances and ~42-inch eye-level center heights to balance your TV screen with surrounding louvers and console drawers."
                tables={tables}
            />

            <GallerySection {...gallery} />
            <FAQSection title="TV Panel" italicWord="FAQs" items={furnitureFaqs.tvPanels} />
            <CompleteInteriors links={relatedLinks} />

            <CTA
                tag="Custom TV Units"
                title={
                    <>
                        Ready To Upgrade
                        <br />
                        Your Living Room TV Panel?
                    </>
                }
                description="Schedule a free consultation with our design experts for floating entertainment units with concealed cable management and custom finishes."
            />
        </>
    );
}
