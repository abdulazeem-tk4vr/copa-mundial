interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <>
      <h2>
        <span className="bar" />
        {title}
      </h2>
      {subtitle ? <p className="sub">{subtitle}</p> : null}
    </>
  );
}
