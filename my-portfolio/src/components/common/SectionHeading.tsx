interface Props {
  eyebrow: string;
  title: string;
}

export default function SectionHeading({
  eyebrow,
  title,
}: Props) {
  return (
    <div className="mb-6">
      <p className="text-[11px] uppercase tracking-[2px] text-[#303740]">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-2xl font-medium tracking-tight text-[#222a32]">
        {title}
      </h2>
    </div>
  );
}