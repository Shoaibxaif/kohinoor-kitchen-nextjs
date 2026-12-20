import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function TechnicalSpecs({
  tag = "Technical Specifications",
  title = "Dimensions &",
  italicWord = "Ergonomics",
  description,
  rows = [],
}) {
  return (
    <section
      className="bg-cream py-24 lg:py-28 border-t border-border"
      aria-labelledby="layout-specs-title"
    >
      <Container>
        <SectionHeading
          id="layout-specs-title"
          tag={tag}
          title={title}
          italicWord={italicWord}
        />

        {description && (
          <p className="mx-auto mt-6 max-w-3xl text-center leading-8 text-muted">
            {description}
          </p>
        )}

        <div
          className="mx-auto mt-14 max-w-4xl overflow-x-auto border border-border"
          role="region"
          aria-label="Technical specifications and ergonomics"
          tabIndex={0}
        >
          <table className="w-full min-w-[580px] bg-white text-left text-sm leading-7">
            <thead className="bg-dark text-white">
              <tr>
                <th scope="col" className="px-6 py-4 font-medium">
                  Specification
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  Recommended Standard
                </th>
                <th scope="col" className="px-6 py-4 font-medium">
                  Planning Note
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ label, value, note }) => (
                <tr key={label} className="border-t border-border">
                  <th
                    scope="row"
                    className="whitespace-nowrap px-6 py-5 font-medium text-dark"
                  >
                    {label}
                  </th>
                  <td className="px-6 py-5 font-medium text-dark">{value}</td>
                  <td className="px-6 py-5 text-mid">{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
