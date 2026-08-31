import { cn } from "@/lib/utils";
import { PanningShot } from "./PanningShot";

const sectionLabels = [
  "01 / Hero",
  "02 / Page",
  "03 / Page",
  "04 / Page",
  "05 / Page",
  "06 / Page",
  "07 / Page",
  "08 / Page",
];

export function ScreenFrame({
  src,
  alt,
  label,
  className,
  aspect = "web",
  pan = false,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: "web" | "app";
  pan?: boolean;
}) {
  return (
    <figure className={cn("overflow-hidden border border-line bg-black", className)}>
      {pan ? (
        <PanningShot src={src} alt={alt} aspect={aspect} />
      ) : (
        <div
          className={cn(
            "overflow-hidden",
            aspect === "app" ? "aspect-[4/5]" : "aspect-[16/10]"
          )}
        >
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-top"
          />
        </div>
      )}
      {label ? (
        <figcaption className="border-t border-line bg-studio px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function sectionLabel(index: number) {
  return sectionLabels[index] ?? `${String(index + 1).padStart(2, "0")} / Page`;
}
