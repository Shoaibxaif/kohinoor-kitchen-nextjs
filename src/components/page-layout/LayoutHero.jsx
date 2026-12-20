import Hero from "@/components/common/Hero";

export default function LayoutHero({
  tag,
  subtitle,
  title,
  description,
  image,
  imageAlt,
  buttonText,
  buttonLink,
}) {
  return (
    <Hero
      tag={tag}
      subtitle={subtitle}
      title={title}
      description={description}
      image={image}
      imageAlt={imageAlt}
      buttonText={buttonText}
      buttonLink={buttonLink}
    />
  );
}
