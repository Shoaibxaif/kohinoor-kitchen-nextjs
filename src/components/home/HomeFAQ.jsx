import Link from "next/link";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { ROUTES } from "@/constants/routes";
import { homeFaqs as faqs } from "@/data/homeFaq";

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
