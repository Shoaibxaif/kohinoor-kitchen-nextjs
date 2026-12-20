import PageHero from "@/components/common/PageHero";
import heroImage from "@/assets/images/hero-kitchen.jpg";
import WhyKohinoor from "@/components/modular-kitchen/WhyKohinoor";
import KitchenLayouts from "@/components/modular-kitchen/KitchenLayouts";
import MaterialOptions from "@/components/modular-kitchen/MaterialOptions";
import ComparisonTables from "@/components/modular-kitchen/ComparisonTables";
import Accessories from "@/components/modular-kitchen/Accessories";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Testimonials from "@/components/common/Testimonials";
import FAQ from "@/components/modular-kitchen/FAQ";
import CTASection from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/siteConfig";
import { modularKitchenFaqs } from "@/data/modularKitchenFaq";

const pageTitle = "Modular Kitchen Designs Delhi NCR";
const pageDescription =
    "Custom modular kitchen design and installation with smart storage, premium materials, and expert craftsmanship for modern homes in Delhi NCR.";
const pageUrl = `${SITE.url}/modular-kitchen/`;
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
        "modular kitchens delhi",
        "modular kitchen designers",
        "custom kitchen cabinets",
        "kitchen storage solutions",
        "premium modular kitchens",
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

export default function ModularKitchenPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: modularKitchenFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
            },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
            { "@type": "ListItem", position: 2, name: "Modular Kitchens", item: pageUrl },
        ],
    };

    return (
        <>
            <StructuredData data={faqSchema} />
            <StructuredData data={breadcrumbSchema} />
            <PageHero
                tag="Modular Kitchen Designers"
                title="Premium Modular Kitchens in Delhi NCR"
                description="Custom modular kitchen design, manufacturing, and installation with intelligent storage, premium materials, and expert craftsmanship."
                image={heroImage}
                primaryAction={{
                    label: "Book a Free Design Consultation",
                    to: ROUTES.CONTACT,
                }}
                secondaryAction={{
                    label: "View Our Projects",
                    to: ROUTES.PROJECTS,
                }}
            />
            <WhyKohinoor />
            <KitchenLayouts />
            <MaterialOptions />
            <ComparisonTables />
            <Accessories />
            <FeaturedProjects />
            <Testimonials />
            <FAQ />
            <CTASection />
        </>
    );
}
