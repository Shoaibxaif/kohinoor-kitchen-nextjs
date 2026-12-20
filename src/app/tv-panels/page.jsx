import { tvPanelData } from "@/data/tvPanel";

import LayoutHero from "@/components/page-layout/LayoutHero";
import AboutSection from "@/components/page-layout/AboutSection";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";

import CTA from "@/components/home/CTASection";

import tvPanelImage from "@/assets/images/tv-panel/hero.jpg";
import { furnitureFaqs } from "@/data/furnitureFaq";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Custom Modern TV Panels in Delhi NCR";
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
    const { hero, gallery } = tvPanelData;

    return (
        <>
            <LayoutHero {...hero} />

            <AboutSection
                tag="Premium TV Panels"
                title="Designed For"
                italicWord="Modern Entertainment"
                description="Elevate your living room with custom-designed TV panels that combine elegant aesthetics, practical storage, and premium craftsmanship. Every TV unit is tailored to complement your interior while keeping your entertainment space clean and organized."
                image={tvPanelImage}
                imageAlt="Luxury TV Panel"
                points={[
                    "Modern Floating TV Units",
                    "Wall-Mounted Entertainment Panels",
                    "Integrated Storage Cabinets",
                    "Premium Laminates & Wooden Finishes",
                    "Concealed Cable Management",
                    "Expert Installation",
                ]}
            />

            <GallerySection {...gallery} />
            <FAQSection title="TV Panel" italicWord="FAQs" items={furnitureFaqs.tvPanels} />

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
