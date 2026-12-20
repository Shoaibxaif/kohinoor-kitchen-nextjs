import { sofaData } from "@/data/sofa";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import SpecTablesSection from "@/components/page-layout/SpecTablesSection";
import CompleteInteriors from "@/components/page-layout/CompleteInteriors";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";

import sofaImage from "@/assets/images/sofas/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

const pageTitle = "Custom Sofas & Sectionals Delhi NCR";
const pageDescription =
    "Discover premium custom sofas in Delhi NCR designed for comfort, durability, and timeless style in modern living spaces.";
const pageUrl = `${SITE.url}/sofas/`;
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
        "custom sofas Delhi NCR",
        "luxury sofa design Delhi",
        "modular sofa manufacturers Delhi",
        "sectional sofa Delhi",
        "living room furniture Delhi NCR",
    ],
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: "Premium custom sofas in Delhi NCR designed for modern living rooms with comfort and style.",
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

export default function SofaPage() {
    const { hero, gallery, tables, relatedLinks } = sofaData;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: "Custom Sofas & L-Shaped Sectionals in Delhi NCR",
                    serviceType: "Custom Sofa Design, Upholstery & Delivery",
                    description: pageDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "Sofas", url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(furnitureFaqs.sofas, pageUrl)} />
            <LayoutHero {...hero} />

            <AboutSection
                tag="Handcrafted Living Room Seating"
                title="Built Inside &"
                italicWord="Out For Comfort"
                description="True sofa longevity sits underneath the upholstery. Our custom sofas start with kiln-seasoned solid Teak, Marandi, or Sal wood frames, layered with 40-density high-resilience foam over pocket springs or elastic webbing to prevent sagging — wrapped in breathable, Delhi NCR climate-friendly fabrics, leatherette, or genuine leather."
                image={sofaImage}
                imageAlt="Custom L-shaped sectional sofa with seasoned solid wood frame in Delhi NCR"
                points={[
                    "Seasoned Solid Wood Frames (Teak / Marandi / Sal)",
                    "40-Density HR Foam + Pocket Springs / Elastic Webbing",
                    "L-Shaped Sectionals, 3+2, 3+1+1 & Sofa-Cum-Beds",
                    "Stain-Resistant & Pet-Friendly Woven Fabrics",
                    "Leatherette & Genuine Leather Upholstery Options",
                    "Custom Sizing, Seat Depth & Orientation",
                ]}
            />

            <SpecTablesSection
                tag="Sofa Buying Guide"
                title="Configurations &"
                italicWord="Build Specifications"
                description="Compare seating layouts alongside internal frame, foam density, and upholstery specs to choose a sofa that holds its shape for years."
                tables={tables}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Sofa Design" italicWord="FAQs" items={furnitureFaqs.sofas} />
            <CompleteInteriors links={relatedLinks} />

            <CTA
                tag="Custom Living Room Seating"
                title={
                    <>
                        Ready To Design
                        <br />
                        Your Custom Sofa Set?
                    </>
                }
                description="Schedule a free consultation with our design experts for L-shaped, sectional, and upholstered sofas tailored to your living room dimensions and comfort."
            />
        </>
    );
}
