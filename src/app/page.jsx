import Hero from "@/components/home/Hero";
import MarqueeBar from "@/components/home/MarqueeBar";
import KitchenCategories from "@/components/home/KitchenCategories";
import FurnitureCategories from "@/components/home/FurnitureCategories";
import AboutSection from "@/components/home/AboutSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import DesignProcess from "@/components/home/DesignProcess";
import Testimonials from "@/components/common/Testimonials";
import CTASection from "@/components/home/CTASection";
import HomeFAQ from "@/components/home/HomeFAQ";
import StructuredData from "@/components/common/StructuredData";
import { SITE } from "@/constants/siteConfig";
import socialImage from "@/assets/images/hero-kitchen.jpg";

const title = "Modular Kitchen Designs in Delhi NCR | Kohinoor Kitchens";
const description = "Explore modular kitchen designs in Delhi NCR with Kohinoor Kitchens. Discover custom layouts, smart storage and finishes for your home.";
const socialImages = [{
  url: socialImage.src,
  width: socialImage.width,
  height: socialImage.height,
  alt: "Modular kitchen design by Kohinoor Kitchens",
}];

export const metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "modular kitchen Delhi NCR",
    "modular kitchen design Delhi",
    "modular kitchen Ghaziabad",
    "modular kitchen Noida",
    "modular kitchen Gurgaon",
    "L-shaped modular kitchen",
    "U-shaped modular kitchen",
    "island kitchen design",
    "parallel kitchen design",
    "modular kitchen cost Delhi NCR",
    "matte finish modular kitchen",
    "handle-less kitchen design",
    "custom wardrobes Delhi NCR",
    "luxury interior design Delhi",
    "best modular kitchen Delhi",
    "affordable modular kitchen Noida",
    "premium modular kitchen Gurgaon",
    "modern modular kitchen designs",
    "small apartment kitchen layouts Delhi",
    "luxury island kitchen Delhi NCR",
    "budget modular kitchen Ghaziabad",
    "top modular kitchen brands Delhi NCR",
    "latest modular kitchen trends Delhi",
    "kitchen renovation Delhi NCR",
    "interior design services Delhi NCR"
  ],
  openGraph: {
    title,
    description,
    url: SITE.url,
    siteName: SITE.name,
    images: socialImages,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: socialImages,
  },
};

export default function HomePage() {
  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${SITE.url}/#webpage`,
        url: `${SITE.url}/`,
        name: title,
        description,
        inLanguage: "en-IN",
        about: { "@id": SITE.url },
        publisher: { "@id": SITE.url },
      }} />
      <Hero />
      <MarqueeBar />
      <KitchenCategories />
      <FurnitureCategories />
      <AboutSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <DesignProcess />
      <Testimonials />
      <HomeFAQ />
      <CTASection />
    </>
  );
}
