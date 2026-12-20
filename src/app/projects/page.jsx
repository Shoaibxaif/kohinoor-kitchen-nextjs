import HeroSection from "@/components/projects/ProjectsHero";
import ProjectsInteractive from "@/components/projects/ProjectsInteractive";
import ProjectStats from "@/components/projects/ProjectStats";
import ProcessTimeline from "@/components/projects/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials";
import ProjectFAQ from "@/components/projects/ProjectFAQ";
import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";
import { SITE } from "@/constants/siteConfig";
import { projectFaq } from "@/data/projectFaq";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildWebPageSchema,
} from "@/lib/schema";

const pageTitle = "Kitchen & Interior Projects NCR";
const pageDescription =
    "Explore our collection of luxury modular kitchens, wardrobes, and custom furniture projects designed for apartments and villas across Delhi NCR.";
const pageUrl = `${SITE.url}/projects/`;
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

export default function ProjectsPage() {
    const pageSchema = buildWebPageSchema({
        type: "CollectionPage",
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
    });
    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", url: `${SITE.url}/` },
        { name: "Projects", url: pageUrl },
    ]);
    const faqSchema = buildFaqSchema(projectFaq.items, pageUrl);

    return (
        <>
            <StructuredData data={pageSchema} />
            <StructuredData data={breadcrumbSchema} />
            <StructuredData data={faqSchema} />
            <HeroSection />
            <ProjectsInteractive />
            <ProjectStats />
            <ProcessTimeline />
            <Testimonials />
            <ProjectFAQ />
            <CTA
                tag="Plan Your Space"
                title={
                    <>
                        Inspired By
                        <br />
                        Our Completed Work?
                    </>
                }
                description="Share your floor plan and ideas with our team to get a custom design proposal for modular kitchens, wardrobes, and home furniture across Delhi NCR."
            />
        </>
    );
}
