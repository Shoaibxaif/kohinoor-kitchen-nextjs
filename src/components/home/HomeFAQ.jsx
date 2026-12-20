import Link from "next/link";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { ROUTES } from "@/constants/routes";

const faqs = [
  {
    question: "What is a modular kitchen?",
    answer: "A modular kitchen is a kitchen built from cabinet units arranged to fit your space. These units combine worktops, drawers, shelves and appliance storage in layouts such as L-shaped, U-shaped, parallel, straight or island kitchens.",
  },
  {
    question: "How much does a modular kitchen cost in Delhi NCR?",
    answer: "The cost depends on five key factors: layout and running feet, carcass board (HDHMR vs. BWP marine plywood), shutter finish (laminate, acrylic, or PU), branded hardware (Hafele, Hettich, or Blum), and internal storage accessories. Kohinoor Modular Kitchen provides a free site measurement and itemized quotation after discussing your requirements.",
  },
  {
    question: "How should I plan my kitchen installation timeline?",
    answer: "Most modular kitchen projects are completed within 3 to 4 weeks from final design approval, covering factory manufacturing, delivery, and on-site installation. Confirm site readiness and schedule with our team before coordinating other renovation work.",
  },
  {
    question: "Which materials and finishes can I choose?",
    answer: "Our kitchen range includes BWP marine plywood and HDHMR cabinet options, along with finishes such as matte laminate, acrylic, and PU surfaces. Discuss moisture exposure, maintenance, appearance, and budget with our team to select the right combination.",
  },
  {
    question: "Which areas does Kohinoor Modular Kitchen serve?",
    answer: "Kohinoor Modular Kitchen is based in Ghaziabad with primary service across Delhi NCR (Delhi, Noida, Gurugram, Ghaziabad, and Faridabad). Select turnkey projects outside NCR are available on consultation.",
  },
  {
    question: "Can I plan wardrobes and furniture alongside my kitchen?",
    answer: "Yes. Alongside modular kitchens, Kohinoor Modular Kitchen offers custom wardrobes, beds, sofas, TV panels, and dining furniture. You can discuss these together when planning storage and finishes for your home.",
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
