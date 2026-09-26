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
    answer: "The cost depends on your kitchen dimensions, layout, cabinet materials, shutter finishes, hardware and accessories. Kohinoor Kitchens prepares a tailored quote after discussing your requirements. Share your measurements and preferred layout to start planning your budget.",
  },
  {
    question: "How should I plan my kitchen installation timeline?",
    answer: "Plan for consultation, measurements, design approval, manufacturing and installation. Ask our team to confirm the schedule for your specific scope before arranging other renovation work; material choices and site readiness should be discussed during planning.",
  },
  {
    question: "Which materials and finishes can I choose?",
    answer: "Our kitchen range includes plywood and HDHMR cabinet options, along with finishes such as acrylic and matte surfaces. Discuss moisture exposure, maintenance, appearance and budget with our team to select the combination for your kitchen.",
  },
  {
    question: "Which areas does Kohinoor Kitchens serve?",
    answer: "Kohinoor Kitchens is based in Ghaziabad and serves homeowners across Delhi NCR, including Delhi, Noida, Gurugram, Ghaziabad and Faridabad. Contact our team with your project location to discuss a consultation.",
  },
  {
    question: "Can I plan wardrobes and furniture alongside my kitchen?",
    answer: "Yes. Alongside modular kitchens, Kohinoor Kitchens offers custom wardrobes, beds, sofas, TV panels and dining furniture. You can discuss these together when planning storage and finishes for your home.",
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
