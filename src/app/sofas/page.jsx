import { sofaData } from "@/data/sofa";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";

import sofaImage from "@/assets/images/sofas/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Custom Sofas & Sectionals in Delhi NCR";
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
    const { hero, gallery } = sofaData;

    return (
        <>
            <LayoutHero {...hero} />

            <AboutSection
                tag="Premium Sofas"
                title="Designed For"
                italicWord="Everyday Comfort"
                description="Transform your living room with premium sofas crafted for exceptional comfort, durability, and timeless style. From compact seating solutions to luxurious sectional sofas, every piece is customized to complement your home and lifestyle."
                image={sofaImage}
                imageAlt="Luxury Living Room Sofa"
                points={[
                    "L-Shaped & Sectional Sofas",
                    "Premium Fabric & Leather Upholstery",
                    "Solid Wood Frame Construction",
                    "Custom Sizes & Configurations",
                    "High-Density Foam Cushioning",
                    "Expert Delivery & Installation",
                ]}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Sofa Design" italicWord="FAQs" items={furnitureFaqs.sofas} />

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
