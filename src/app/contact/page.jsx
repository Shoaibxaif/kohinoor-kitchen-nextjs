import HeroSection from "@/components/contact/ContactHero";
import ContactOptions from "@/components/contact/ContactOptions";
import ContactForm from "@/components/contact/ContactForm";
import FAQ from "@/components/projects/ProjectFAQ";
import CTA from "@/components/home/CTASection";
import StructuredData from "@/components/common/StructuredData";
import { SITE } from "@/constants/siteConfig";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

const pageTitle = "Contact Showroom — Free Quote";
const pageDescription =
    "Schedule a free consultation with Kohinoor Modular Kitchen for premium modular kitchen design, manufacture, and installation across Delhi NCR.";
const pageUrl = `${SITE.url}/contact/`;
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
        "modular kitchen consultation",
        "contact kitchen designers",
        "Delhi NCR modular kitchens",
        "kitchen showroom Ghaziabad",
        "premium kitchen builders",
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

export default function ContactPage() {
    const pageSchema = buildWebPageSchema({
        type: "ContactPage",
        name: pageTitle,
        description: pageDescription,
        url: pageUrl,
    });
    const breadcrumbSchema = buildBreadcrumbSchema([
        { name: "Home", url: `${SITE.url}/` },
        { name: "Contact", url: pageUrl },
    ]);

    return (
        <>
            <StructuredData data={pageSchema} />
            <StructuredData data={breadcrumbSchema} />
            <HeroSection />
            <ContactOptions />
            <ContactForm />
            <FAQ />
            <CTA
                tag="Visit Our Showroom"
                title={
                    <>
                        Prefer To Speak
                        <br />
                        With Our Team Directly?
                    </>
                }
                description="Visit our Shaheed Nagar showroom in Ghaziabad (Mon–Sat, 10 AM–7 PM) or call us to discuss your modular kitchen, wardrobe, or furniture requirements."
                primaryLabel="Explore Completed Projects"
                primaryHref="/projects/"
            />
        </>
    );
}
