import "./professional.css";

type SectionLabelProps = {
  index: string;
  children: string;
};

export function SectionLabel({ index, children }: SectionLabelProps) {
  return (
    <p className="section-kicker">
      <span>{index}</span>
      {children}
    </p>
  );
}
