import { diningFurnitureData } from "@/data/diningFurniture";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import SpecTablesSection from "@/components/page-layout/SpecTablesSection";
import CompleteInteriors from "@/components/page-layout/CompleteInteriors";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";

import diningImage from "@/assets/images/dining/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

const pageTitle = "Custom Dining Sets in Delhi NCR";
const pageDescription =
    "Explore premium dining furniture in Delhi NCR with elegant dining tables, chairs, and crafted finishes for modern homes.";
const pageUrl = `${SITE.url}/dining-furniture/`;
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
        "dining furniture Delhi NCR",
        "custom dining table Delhi",
        "luxury dining chairs",
        "modular dining set Delhi",
        "modern dining room furniture",
    ],
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: "Premium dining furniture in Delhi NCR crafted for modern homes, family gatherings, and timeless style.",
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

export default function DiningFurniturePage() {
    const { hero, gallery, tables, relatedLinks } = diningFurnitureData;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: "Custom Dining Tables & Chair Sets in Delhi NCR",
                    serviceType: "Custom Dining Furniture Design & Installation",
                    description: pageDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "Dining Furniture", url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(furnitureFaqs.dining, pageUrl)} />
            <LayoutHero {...hero} />

            <AboutSection
                tag="Custom Dining Tables & Chairs"
                title="Crafted For"
                italicWord="Open-Plan Homes"
                description="We build made-to-order 4, 6, and 8-seater dining sets tailored to your room clearance and kitchen finishes. Pair Italian marble or onyx, low-maintenance quartz/sintered stone, or solid Teak and Sheesham tabletops with PVD-coated stainless steel or sculpted solid wood bases and ergonomic upholstered dining chairs."
                image={diningImage}
                imageAlt="Custom 6-seater marble top dining table and upholstered chair set in Delhi NCR"
                points={[
                    "Made-to-Order 4, 6 & 8-Seater Dining Sets",
                    "Italian Marble / Onyx, Quartz / Sintered Stone & Solid Wood Tops",
                    "Solid Teak / Sheesham Craftsmanship & PVD Stainless Steel Bases",
                    "Ergonomic Upholstered Chairs Coordinated With Kitchens",
                    "Engineered Around 30–36 in Chair Pull-Out Clearance",
                    "3–4 Week Delivery & Assembly Across Delhi NCR",
                ]}
            />

            <SpecTablesSection
                tag="Dining Planning Guide"
                title="Dimensions, Clearances &"
                italicWord="Material Specs"
                description="Verify room proportions, pull-out spacing, and tabletop porosity before finalizing your dining table slab and chair upholstery."
                tables={tables}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Dining Furniture" italicWord="FAQs" items={furnitureFaqs.dining} />
            <CompleteInteriors links={relatedLinks} />

            <CTA
                tag="Custom Dining Sets"
                title={
                    <>
                        Ready To Craft
                        <br />
                        Your Custom Dining Set?
                    </>
                }
                description="Schedule a free consultation with our design experts for custom 4, 6, and 8-seater dining tables and chairs tailored to your home interiors."
            />
        </>
    );
}
