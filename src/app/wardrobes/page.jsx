import { wardrobeData } from "@/data/wardrobe";

import LayoutHero from "@/components/page-layout/LayoutHero";
import GallerySection from "@/components/page-layout/GallerySection";
import AboutSection from "@/components/page-layout/AboutSection";
import FAQSection from "@/components/page-layout/FAQSection";
import wardrobeImage from "@/assets/images/wardrobe/hero.jpg";

import CTA from "@/components/home/CTASection";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Modular Wardrobes in Ghaziabad & Delhi NCR";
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
    const { hero, gallery } = wardrobeData;

    return (
        <>
            <LayoutHero {...hero} />

            <AboutSection
                tag="Premium Wardrobes"
                title="Designed For"
                italicWord="Modern Living"
                description="Our modular wardrobes are thoughtfully crafted to maximize storage while complementing your bedroom interiors. Every wardrobe is customized to match your lifestyle, room dimensions, and preferred finishes."
                image={wardrobeImage}
                imageAlt="Luxury Modular Wardrobe"
                points={[
                    "Sliding & Hinged Wardrobes",
                    "Customized Internal Storage",
                    "Premium Laminates & Acrylic Finishes",
                    "Soft-Close Hardware",
                    "Expert Installation",
                ]}
            />

            <GallerySection {...gallery} />
            <FAQSection title="Wardrobe" italicWord="FAQs" items={furnitureFaqs.wardrobes} />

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
