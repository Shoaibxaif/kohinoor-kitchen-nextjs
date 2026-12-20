import Link from "next/link";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { ROUTES } from "@/constants/routes";

const faqs = [
  {
    question: "Which modular kitchen layout suits 2BHK and 3BHK flats in Delhi NCR?",
    answer: "Most Delhi NCR 2BHK and 3BHK builder flats work best with L-shaped kitchens (65–100+ sq.ft open plans) or parallel kitchens (7.5–8.5 ft wide rectangular spaces leading to a utility balcony). Larger 3BHK and villa kitchens can upgrade to U-shaped or island configurations once circulation space allows.",
  },
  {
    question: "How do I book a consultation at the Ghaziabad showroom?",
    answer: "Visit Kohinoor Modular Kitchen at G-396, Shaheed Nagar, Near Shaheed Nagar Metro Station (Pillar No. 142), Ghaziabad, Mon–Sat from 10:00 AM to 7:00 PM IST, or call +91 8929120505. You can also book online for a free site measurement and finish walkthrough before finalizing your design.",
  },
  {
    question: "Which cities and areas does Kohinoor Modular Kitchen cover?",
    answer: "Our primary service area covers all of Delhi NCR — Delhi, Noida, Gurugram, Ghaziabad, and Faridabad — with factory manufacturing, delivery, and trained installation teams. Select turnkey projects outside NCR can also be scheduled on consultation.",
  },
  {
    question: "Can I bundle wardrobes and custom furniture with my kitchen?",
    answer: "Yes. Many homeowners order modular kitchens together with matching wardrobes, hydraulic storage beds, custom sofas, TV panels, and dining furniture from one studio. Bundling keeps laminates, wood tones, hardware quality, and installation timelines consistent across rooms.",
  },
  {
    question: "What is your typical project timeline and warranty coverage?",
    answer: "From final design sign-off, kitchen manufacturing, delivery, and on-site installation are completed in 3–4 weeks. Every modular kitchen is backed by a 1-Year Service Warranty & 7-Year Hardware Warranty, subject to brand and project terms.",
  },
  {
    question: "What factors decide the final budget for a custom kitchen?",
    answer: "Every home receives a custom itemized quote rather than a flat estimate. Five variables drive the total: chosen layout and cabinet running feet, core board (HDHMR vs. BWP marine plywood), outer shutter finish (laminate, acrylic, or PU), hardware tier (Ebco/Ozone/Korraline vs. Hafele/Hettich/Blum), and internal pull-out accessories.",
  },
];

export default function HomeFAQ() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-labelledby="home-faq-title">
      <Container>
        <SectionHeading
          id="home-faq-title"
          tag="Frequently Asked Questions"
          title="Your Kitchen Questions,"
          italicWord="Answered"
        />
        <div className="mt-16 grid gap-x-12 md:grid-cols-2">
          {faqs.map(({ question, answer }) => (
            <div key={question} className="border-t border-border py-7">
              <h3 className="text-xl text-dark">{question}</h3>
              <p className="mt-4 leading-8 text-mid">{answer}</p>
            </div>
          ))}
        </div>
        <Link href={ROUTES.CONTACT} className="mt-6 inline-block font-medium underline underline-offset-4">Discuss your kitchen with our team</Link>
      </Container>
    </section>
  );
}
