"use client";

import {
  FaBehance,
  FaDribbble,
  FaTelegram,
  FaVimeoV,
  FaVk,
  FaYoutube,
} from "react-icons/fa6";
import { SiHabr } from "react-icons/si";

import { SOCIAL_LINKS } from "@/lib/site-links";

const socialIconMap = {
  Dribbble: FaDribbble,
  Behance: FaBehance,
  VKontakte: FaVk,
  Telegram: FaTelegram,
  Habr: SiHabr,
  Vimeo: FaVimeoV,
  YouTube: FaYoutube,
};

export function SocialLinks() {
  return (
    <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
      {SOCIAL_LINKS.map((link) => {
        const Icon = socialIconMap[link.label as keyof typeof socialIconMap];
        if (!Icon) return null;

        return (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={link.label}
            title={link.label}
            className="rounded-full border border-border p-2 transition-colors hover:border-primary hover:text-primary"
          >
            <Icon className="size-4" />
          </a>
        );
      })}
    </div>
  );
}
