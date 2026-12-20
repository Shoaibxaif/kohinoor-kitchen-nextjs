import { wardrobeData } from "@/data/wardrobe";

import LayoutHero from "@/components/page-layout/LayoutHero";
import GallerySection from "@/components/page-layout/GallerySection";
import AboutSection from "@/components/page-layout/AboutSection";
import SpecTablesSection from "@/components/page-layout/SpecTablesSection";
import CompleteInteriors from "@/components/page-layout/CompleteInteriors";
import FAQSection from "@/components/page-layout/FAQSection";
import wardrobeImage from "@/assets/images/wardrobe/hero.jpg";

import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

const pageTitle = "Modular Wardrobes Ghaziabad & NCR";
const pageDescription =
    "Explore premium modular wardrobes in Ghaziabad and Delhi NCR with smart storage, modern finishes, and custom interiors.";
const pageUrl = `${SITE.url}/wardrobes/`;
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
        "modular wardrobes Ghaziabad",
        "custom wardrobes Delhi NCR",
        "sliding wardrobe design",
        "luxury wardrobe manufacturers Delhi",
        "bedroom storage solutions",
    ],
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: "Premium modular wardrobes in Ghaziabad and Delhi NCR designed to maximize storage and style.",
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

export default function WardrobePage() {
    const { hero, gallery, tables, relatedLinks } = wardrobeData;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: "Custom Modular Wardrobes in Ghaziabad & Delhi NCR",
                    serviceType: "Modular Wardrobe Design, Manufacturing & Installation",
                    description: pageDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "Wardrobes", url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(furnitureFaqs.wardrobes, pageUrl)} />
            <LayoutHero {...hero} />

            <AboutSection
                tag="Ghaziabad Showroom & Delhi NCR Projects"
                title="Engineered For"
                italicWord="Modern Bedrooms"
                description="Built at our factory and showcased at our Ghaziabad showroom (G-396, Shaheed Nagar), our custom wardrobes serve homes across Delhi, Noida, Gurugram, Ghaziabad, and Faridabad. Every unit pairs 18mm HDHMR or BWP IS:710 plywood carcasses with calibrated edge-banding, branded sliding tracks, and bespoke internal organization."
                image={wardrobeImage}
                imageAlt="Custom modular wardrobe interior organizers in Ghaziabad and Delhi NCR"
                points={[
                    "18mm HDHMR & BWP IS:710 Plywood Carcass",
                    "Fluted, Lacquered Glass, Mirror, Acrylic, Matte Laminate & PU Shutters",
                    "Hettich & Hafele Sliding Tracks & Soft-Close Hinges",
                    "Trouser Pull-Outs, Jewellery Trays & Hydraulic Pull-Down Hangers",
                    "Integrated Motion-Sensor LED Strips & Loft Storage",
                    "3–4 Week Delivery Across Delhi NCR",
                ]}
            />

            <SpecTablesSection
                tag="Wardrobe Planning Guide"
                title="Types, Clearances &"
                italicWord="Hardware Specs"
                description="Compare wardrobe door clearances, standard 24-inch hanging depth, core boards, and internal accessories before your showroom measurement visit."
                tables={tables}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Wardrobe" italicWord="FAQs" items={furnitureFaqs.wardrobes} />
            <CompleteInteriors links={relatedLinks} />

            <CTA
                tag="Custom Wardrobes"
                title={
                    <>
                        Ready To Design
                        <br />
                        Your Custom Wardrobe?
                    </>
                }
                description="Schedule a free consultation with our design experts for sliding, hinged, or walk-in wardrobes tailored to your bedroom dimensions and storage needs."
            />
        </>
    );
}
