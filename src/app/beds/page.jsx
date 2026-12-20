import { bedData } from "@/data/bed";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import SpecTablesSection from "@/components/page-layout/SpecTablesSection";
import CompleteInteriors from "@/components/page-layout/CompleteInteriors";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";

import bedImage from "@/assets/images/beds/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

const pageTitle = "Custom Storage Beds in Delhi NCR";
const pageDescription =
    "Explore premium custom storage beds in Delhi NCR with elegant designs, smart organization, and durable craftsmanship for modern bedrooms.";
const pageUrl = `${SITE.url}/beds/`;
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
        "custom beds Delhi NCR",
        "storage bed design Delhi",
        "modular beds Delhi",
        "premium bedroom furniture Delhi NCR",
        "hydraulic storage bed",
    ],
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: "Premium custom storage beds in Delhi NCR designed for comfort, style, and smart bedroom organization.",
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

export default function BedPage() {
    const { hero, gallery, tables, relatedLinks } = bedData;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: "Custom Hydraulic & Wooden Storage Beds in Delhi NCR",
                    serviceType: "Custom Bed Design, Manufacturing & Installation",
                    description: pageDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "Beds", url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(furnitureFaqs.beds, pageUrl)} />
            <LayoutHero {...hero} />

            <AboutSection
                tag="Engineered Storage Beds"
                title="Built For"
                italicWord="Quiet Strength"
                description="Every custom bed combines heavy-duty 18mm/19mm BWP or calibrated commercial plywood and HDHMR box framing with anti-termite/borer treatment, twin 100–150 kg hydraulic gas-lift pistons, solid wood accents, and tailored cushioned headboards designed around your mattress and room clearances."
                image={bedImage}
                imageAlt="Custom hydraulic storage bed frame and upholstered headboard in Delhi NCR"
                points={[
                    "18mm/19mm BWP/Commercial Plywood & HDHMR Box Structure",
                    "Heavy-Duty 100–150 kg Hydraulic Gas-Lift Pistons",
                    "Anti-Termite & Anti-Borer Board Treatment",
                    "Custom Velvet, Suede, Bouclé & Leatherette Headboards",
                    "Solid Wood Accents & Soft-Close Drawer Options",
                    "3–4 Week Delivery & Assembly Across Delhi NCR",
                ]}
            />

            <SpecTablesSection
                tag="Bed Sizing Guide"
                title="Indian Standard Sizes &"
                italicWord="Storage Options"
                description="Match mattress dimensions and under-bed access mechanisms to your bedroom floor plan before finalizing headboard height and finishes."
                tables={tables}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Bed Design" italicWord="FAQs" items={furnitureFaqs.beds} />
            <CompleteInteriors links={relatedLinks} />

            <CTA
                tag="Custom Bedroom Furniture"
                title={
                    <>
                        Ready To Build
                        <br />
                        Your Custom Storage Bed?
                    </>
                }
                description="Schedule a free consultation with our design experts for hydraulic storage, king, and queen beds crafted to suit your bedroom across Delhi NCR."
            />
        </>
    );
}
