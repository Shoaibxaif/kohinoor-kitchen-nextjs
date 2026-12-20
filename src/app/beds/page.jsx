import { bedData } from "@/data/bed";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";

import bedImage from "@/assets/images/beds/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Custom Hydraulic Storage Beds in Delhi NCR";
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
    const { hero, gallery } = bedData;

    return (
        <>
            <LayoutHero {...hero} />

            <AboutSection
                tag="Premium Beds"
                title="Designed For"
                italicWord="Better Living"
                description="Our premium beds are thoughtfully designed to combine exceptional comfort, elegant aesthetics, and practical storage solutions. From minimalist platform beds to hydraulic storage beds, every design is customized to suit your bedroom style and everyday lifestyle."
                image={bedImage}
                imageAlt="Premium Wooden Bed"
                points={[
                    "Hydraulic Storage Beds",
                    "King & Queen Size Designs",
                    "Premium Wooden Finishes",
                    "Custom Headboard Designs",
                    "Durable Engineered Construction",
                    "Professional Installation",
                ]}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Bed Design" italicWord="FAQs" items={furnitureFaqs.beds} />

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
