import HeroSection from "@/components/about/AboutHero";
import CTA from "@/components/home/CTASection";
import OurStory from "@/components/about/OurStory";
import CoreValues from "@/components/about/CoreValues";
import WhyChooseUs from "@/components/about/WhyChooseUs";
import Expertise from "@/components/about/Expertise";
import ProcessTimeline from "@/components/projects/ProcessTimeline";
import QualityPromise from "@/components/about/QualityPromise";
import Stats from "@/components/projects/ProjectStats";
import FAQ from "@/components/projects/ProjectFAQ";
import StructuredData from "@/components/common/StructuredData";
import { SITE } from "@/constants/siteConfig";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

const pageTitle = "About Us — Delhi NCR Showroom";
const pageDescription =
    "Discover Kohinoor Modular Kitchen: 18+ years of experience and 6000+ kitchens delivered across Delhi NCR, creating premium modular kitchens for modern homes.";
const pageUrl = `${SITE.url}/about/`;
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
        "about kohinoor kitchens",
        "modular kitchen experts",
        "delhi ncr kitchen designers",
        "premium modular kitchens",
        "custom kitchen installation",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
        title: `${pageTitle} | ${SITE.name}`,
        description: pageDescription,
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
};

export default function AboutPage() {
    const pageSchema = buildWebPageSchema({
        type: "AboutPage",
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
    });
    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", url: `${SITE.url}/` },
        { name: "About", url: pageUrl },
    ]);

    return (
        <>
            <StructuredData data={pageSchema} />
            <StructuredData data={breadcrumbSchema} />
            <HeroSection />
            <OurStory />
            <CoreValues />
            <WhyChooseUs />
            <Expertise />
            <ProcessTimeline />
            <QualityPromise />
            <Stats />
            <FAQ />
            <CTA
                tag="Start Your Project"
                title={
                    <>
                        Ready To Transform
                        <br />
                        Your Home Interiors?
                    </>
                }
                description="Connect with our Ghaziabad-based team to plan factory-manufactured modular kitchens, wardrobes, and custom furniture tailored to your home across Delhi NCR."
            />
        </>
    );
}
