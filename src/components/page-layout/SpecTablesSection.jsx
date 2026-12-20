import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function SpecTablesSection({
  tag = "Specifications & Buying Guide",
  title = "Materials, Sizes &",
  italicWord = "Comparison",
  description,
  tables = [],
  bgClass = "bg-cream",
}) {
  return (
    <section
      className={`${bgClass} py-24 lg:py-28 border-t border-border`}
      aria-labelledby="spec-tables-title"
    >
      <Container>
        <SectionHeading
          id="spec-tables-title"
          tag={tag}
          title={title}
          italicWord={italicWord}
        />

        {description && (
          <p className="mx-auto mt-6 max-w-3xl text-center leading-8 text-muted">
            {description}
          </p>
        )}

        <div className="mt-16 space-y-16">
          {tables.map((table) => (
            <div key={table.title}>
              <h3 className="text-2xl text-dark md:text-3xl">
                {table.title}
                {table.italicWord ? (
                  <>
                    {" "}
                    <em>{table.italicWord}</em>
                  </>
                ) : null}
              </h3>

              {table.description && (
                <p className="mt-3 max-w-3xl leading-7 text-mid">
                  {table.description}
                </p>
              )}

              <div
                className="mt-6 overflow-x-auto border border-border"
                role="region"
                aria-label={table.ariaLabel || table.title}
                tabIndex={0}
              >
                <table className="w-full min-w-[700px] bg-white text-left text-sm leading-7">
                  <thead className="bg-dark text-white">
                    <tr>
                      {table.columns.map((heading) => (
                        <th key={heading} scope="col" className="px-5 py-4 font-medium">
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((cells, rowIdx) => (
                      <tr key={`${cells[0]}-${rowIdx}`} className="border-t border-border">
                        {cells.map((cell, cellIdx) =>
                          cellIdx === 0 ? (
                            <th
                              key={`${cell}-${cellIdx}`}
                              scope="row"
                              className="px-5 py-5 font-medium text-dark"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td key={`${cell}-${cellIdx}`} className="px-5 py-5 text-mid">
                              {cell}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
