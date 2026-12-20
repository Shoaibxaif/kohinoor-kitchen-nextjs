import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { SITE } from "@/constants/siteConfig";
import { ROUTES } from "@/constants/routes";

function CTASection({
    tag = "Free Consultation",
    title = (
        <>
            Ready To Create
            <br />
            Your Dream Kitchen?
        </>
    ),
    description = "Schedule a free consultation with our design experts and discover a kitchen tailored to your lifestyle, space, and aesthetic preferences.",
    primaryLabel = "Book a Free Design Consultation",
    primaryHref = ROUTES.CONTACT,
    secondaryLabel = "Call Now",
}) {
    return (
        <section className="bg-dark py-24 lg:py-32">
            <Container>
                <div className="max-w-4xl mx-auto text-center">

                    <p
                        className="
              text-[11px]
              uppercase
              tracking-[0.18em]
              text-accent
              mb-6
            "
                    >
                        {tag}
                    </p>

                    <h2
                        className="
              text-white
              text-4xl
              md:text-5xl
              lg:text-6xl
              leading-tight
            "
                    >
                        {title}
                    </h2>

                    <p
                        className="
              mt-8
              text-white/60
              max-w-2xl
              mx-auto
              leading-8
            "
                    >
                        {description}
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 justify-center">
                        <Button variant="light" to={primaryHref}>
                            {primaryLabel}
                        </Button>

                        <Button
                            variant="accent"
                            href={`tel:${SITE.phone}`}
                        >
                            {secondaryLabel}
                        </Button>
                    </div>

                </div>
            </Container>
        </section>
    );
}

export default CTASection;
