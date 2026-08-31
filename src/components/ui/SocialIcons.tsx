"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import Facebook01Icon from "@hugeicons/core-free-icons/Facebook01Icon";
import InstagramIcon from "@hugeicons/core-free-icons/InstagramIcon";
import Linkedin02Icon from "@hugeicons/core-free-icons/Linkedin02Icon";
import NewTwitterIcon from "@hugeicons/core-free-icons/NewTwitterIcon";
import TiktokIcon from "@hugeicons/core-free-icons/TiktokIcon";
import UpworkIcon from "@hugeicons/core-free-icons/UpworkIcon";
import WhatsappIcon from "@hugeicons/core-free-icons/WhatsappIcon";
import { SOCIAL_LINKS } from "@/lib/site";

const icons = [
  { name: "WhatsApp", icon: WhatsappIcon, href: SOCIAL_LINKS.whatsapp },
  { name: "X", icon: NewTwitterIcon, href: SOCIAL_LINKS.twitter },
  { name: "Instagram", icon: InstagramIcon, href: SOCIAL_LINKS.instagram },
  { name: "Facebook", icon: Facebook01Icon, href: SOCIAL_LINKS.facebook },
  { name: "TikTok", icon: TiktokIcon, href: SOCIAL_LINKS.tiktok },
  { name: "LinkedIn", icon: Linkedin02Icon, href: SOCIAL_LINKS.linkedin },
  { name: "Upwork", icon: UpworkIcon, href: SOCIAL_LINKS.upwork },
] as const;

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap items-center gap-4 ${className}`}>
      {icons.map((item) => {
        const mark = (
          <HugeiconsIcon
            icon={item.icon}
            size={22}
            color="currentColor"
            strokeWidth={1.5}
          />
        );

        return (
          <li key={item.name}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                className="text-ink transition-colors hover:text-mute"
              >
                {mark}
              </a>
            ) : (
              <span aria-label={item.name} className="text-ink/40">
                {mark}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
