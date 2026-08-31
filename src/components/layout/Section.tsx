import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Container } from "./Container";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
}

export function Section({
  children,
  className,
  id,
  containerSize = "xl",
}: SectionProps) {
  return (
    <section id={id} className={cn("py-20 md:py-28 lg:py-36", className)}>
      <Container size={containerSize}>{children}</Container>
    </section>
  );
}

