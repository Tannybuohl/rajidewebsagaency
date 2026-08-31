"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface CalButtonProps {
  calLink: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "navbar";
}

export function CalButton({
  calLink,
  children,
  className = "",
  variant = "primary",
}: CalButtonProps) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi();
      cal("ui", {
        theme: "light",
        styles: {
          branding: { brandColor: "#0A0A0A" },
        },
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  const variantStyles = {
    primary:
      "rounded-[3px] bg-black px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-white hover:bg-lime hover:text-black",
    secondary:
      "rounded-none border-b border-ink bg-transparent px-0 py-2 text-sm font-semibold uppercase tracking-[0.14em] text-ink hover:text-mute",
    navbar:
      "rounded-[3px] bg-black px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-lime hover:text-black",
  };

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      data-cal-link={calLink}
      data-cal-config='{"layout":"month_view"}'
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 font-display transition-colors duration-300 focus:outline-none focus-visible:outline",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}
