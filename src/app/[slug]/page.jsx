import { notFound } from "next/navigation";
import { kitchenLayouts } from "@/data/kitchenLayouts";
import { SITE } from "@/constants/siteConfig";
import StructuredData from "@/components/common/StructuredData";
import {
    buildBreadcrumbSchema,
    buildFaqSchema,
    buildServiceSchema,
} from "@/lib/schema";

import LayoutHero from "@/components/page-layout/LayoutHero";
import QuickFacts from "@/components/page-layout/QuickFacts";
import KitchenBlueprint from "@/components/page-layout/KitchenBlueprint";
import TechnicalSpecs from "@/components/page-layout/TechnicalSpecs";
import FeatureGrid from "@/components/page-layout/FeatureGrid";
import StorageSolutions from "@/components/page-layout/StorageSolutions";
import GallerySection from "@/components/page-layout/GallerySection";
import FAQSection from "@/components/page-layout/FAQSection";
import RelatedLayouts from "@/components/page-layout/RelatedLayouts";
import CTA from "@/components/home/CTASection";

const slugMap = {
    "l-shaped-kitchen": "lShaped",
    "u-shaped-kitchen": "uShaped",
    "parallel-kitchen": "parallel",
    "island-kitchen": "island",
    "straight-kitchen": "straight",
};

const titleMap = {
    "l-shaped-kitchen": "L-Shaped",
    "u-shaped-kitchen": "U-Shaped",
    "parallel-kitchen": "Parallel",
    "island-kitchen": "Island",
    "straight-kitchen": "Straight",
};

// Static export can only serve the layouts generated below. Unknown slugs
// should resolve to the app's branded not-found page instead of a runtime
// parameter error.
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(slugMap).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const key = slugMap[slug];
    if (!key) return {};

    const layoutName = titleMap[slug];
    const pageTitle = `${layoutName} Modular Kitchen Delhi NCR`;
    const pageDescription = `Explore premium ${layoutName} modular kitchens in Delhi NCR with smart storage, efficient workflow, and luxury finishes for modern homes.`;
    const pageUrl = `${SITE.url}/${slug}/`;
    const socialImages = [
        {
            url: `${SITE.url}/og-image.jpg`,
            width: 1200,
            height: 630,
            alt: `${layoutName} modular kitchen design by ${SITE.name}`,
        },
    ];

    return {
        title: pageTitle,
        description: pageDescription,
        keywords: [
            `${layoutName} modular kitchen`,
            `${layoutName} kitchen design`,
            "modular kitchen Delhi NCR",
            "luxury modular kitchen",
            "custom kitchen design",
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
}

export default async function KitchenLayoutPage({ params }) {
    const { slug } = await params;
    const key = slugMap[slug];

    if (!key) {
        notFound();
    }

    const { hero, quickFacts, blueprint, specs, benefits, storage, gallery, faq, related } =
        kitchenLayouts[key];
    const layoutName = titleMap[slug];
    const pageUrl = `${SITE.url}/${slug}/`;
    const serviceDescription = `Explore premium ${layoutName} modular kitchens in Delhi NCR with smart storage, efficient workflow, and luxury finishes for modern homes.`;

    return (
        <>
            <StructuredData
                data={buildServiceSchema({
                    name: `${layoutName} Modular Kitchen Design`,
                    serviceType: `${layoutName} Modular Kitchen Design & Installation`,
                    description: serviceDescription,
                    url: pageUrl,
                })}
            />
            <StructuredData
                data={buildBreadcrumbSchema([
                    { name: "Home", url: `${SITE.url}/` },
                    { name: "Modular Kitchens", url: `${SITE.url}/modular-kitchen/` },
                    { name: `${layoutName} Kitchen`, url: pageUrl },
                ])}
            />
            <StructuredData data={buildFaqSchema(faq.items, pageUrl)} />
            <LayoutHero {...hero} />
            <QuickFacts {...quickFacts} />
            <KitchenBlueprint {...blueprint} />
            <TechnicalSpecs {...specs} />
            <FeatureGrid {...benefits} />
            <StorageSolutions {...storage} />
            <GallerySection {...gallery} />
            <FAQSection {...faq} />
            <RelatedLayouts {...related} />
            <CTA />
        </>
    );
}
