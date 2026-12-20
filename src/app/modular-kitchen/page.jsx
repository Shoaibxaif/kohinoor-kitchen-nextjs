import PageHero from "@/components/common/PageHero";
import heroImage from "@/assets/images/hero-kitchen.jpg";
import WhyKohinoor from "@/components/modular-kitchen/WhyKohinoor";
import KitchenLayouts from "@/components/modular-kitchen/KitchenLayouts";
import MaterialOptions from "@/components/modular-kitchen/MaterialOptions";
import Accessories from "@/components/modular-kitchen/Accessories";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Testimonials from "@/components/common/Testimonials";
import FAQ from "@/components/modular-kitchen/FAQ";
import CTASection from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/siteConfig";

const pageTitle = "Modular Kitchen Designs in Delhi NCR";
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
        mainEntity: [
            {
                "@type": "Question",
                name: "How much does a modular kitchen cost in Delhi NCR?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "Costs vary based on kitchen size, materials, finish, accessories, and hardware brands. Our premium modular kitchens in Delhi NCR typically start from ₹1.5 lakh, with tailored quotations after a detailed design consultation.",
                },
            },
            {
                "@type": "Question",
                name: "Which material is best for a modular kitchen?",
                acceptedAnswer: {
                    "@type": "Answer",
                    text: "HDHMR board and marine plywood are top choices for modular kitchen cabinets due to their moisture resistance, strength, and long-term durability.",
                },
            },
        ],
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
            <Accessories />
            <FeaturedProjects />
            <Testimonials />
            <FAQ />
            <CTASection />
        </>
    );
}
