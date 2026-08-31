export function SectionIndex({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
      {index} / {label}
    </div>
  );
}
