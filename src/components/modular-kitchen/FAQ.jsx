"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { modularKitchenFaqs as faqs } from "@/data/modularKitchenFaq";

function FAQ() {
    const [active, setActive] = useState(0);

    return (
        <section className="py-24 lg:py-32 bg-white">
            <Container>
                <SectionHeading
                    tag="Frequently Asked Questions"
                    title="Everything You Need"
                    italicWord="To Know"
                />

                <div className="max-w-4xl mx-auto mt-16">
                    {faqs.map((faq, index) => (
                        <div key={faq.question} className="border-b border-border">
                            <button
                                onClick={() => setActive(active === index ? null : index)}
                                className="
                  w-full
                  flex
                  justify-between
                  items-center
                  py-7
                  text-left
                "
                            >
                                <h3 className="text-xl text-dark font-medium">
                                    {faq.question}
                                </h3>

                                {active === index ? (
                                    <Minus className="text-accent" />
                                ) : (
                                    <Plus className="text-accent" />
                                )}
                            </button>

                            <div
                                className={`grid transition-all duration-300 ${active === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                            >
                                <div className="overflow-hidden">
                                    <p className="pb-7 text-muted leading-8 pr-8">{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
}

export default FAQ;
