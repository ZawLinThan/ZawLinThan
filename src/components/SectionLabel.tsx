interface SectionLabelProps {
  as?: "h1" | "h2";
  id?: string;
  children: string;
}

const SectionLabel = ({
  children,
  as: Heading = "h2",
  id,
}: SectionLabelProps) => (
  <Heading className="section-label" id={id}>
    {children}
  </Heading>
);

export default SectionLabel;
