import AnimatedSection from '@/components/common/AnimatedSection.jsx';

export default function SectionHeader({ eyebrow, title, description, align = 'left' }) {
  return (
    <AnimatedSection className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-4 text-3xl font-extrabold leading-[1.08] md:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-7 text-muted md:text-lg">{description}</p> : null}
    </AnimatedSection>
  );
}
