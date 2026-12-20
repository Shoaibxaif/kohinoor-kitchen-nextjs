import { diningFurnitureData } from "@/data/diningFurniture";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";

import diningImage from "@/assets/images/dining/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Custom Dining Tables & Sets in Delhi NCR";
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
    const { hero, gallery } = diningFurnitureData;

    return (
        <>
            <LayoutHero {...hero} />

            <AboutSection
                tag="Premium Dining Furniture"
                title="Designed For"
                italicWord="Memorable Gatherings"
                description="Create an inviting dining space with beautifully crafted dining tables and chairs designed for everyday meals and special occasions. Our dining furniture combines timeless aesthetics, premium materials, and lasting durability to complement modern interiors."
                image={diningImage}
                imageAlt="Luxury Dining Furniture"
                points={[
                    "4, 6 & 8 Seater Dining Sets",
                    "Solid Wood Dining Tables",
                    "Premium Upholstered Chairs",
                    "Custom Finishes & Colors",
                    "Modern & Contemporary Designs",
                    "Professional Delivery & Installation",
                ]}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Dining Furniture" italicWord="FAQs" items={furnitureFaqs.dining} />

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
