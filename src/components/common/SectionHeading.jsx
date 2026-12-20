const SectionHeading = ({
  id,
  tag,
  title,
  italicWord,
  as: HeadingTag = "h2",
}) => {
  return (
    <div>
      <p className="text-[11px] uppercase tracking-[0.18em] text-accent mb-3">
        {tag}
      </p>

      <HeadingTag
        id={id}
        className="font-serif text-4xl md:text-5xl leading-tight text-dark"
      >
        {title} <em>{italicWord}</em>
      </HeadingTag>
    </div>
  );
};

export default SectionHeading;
