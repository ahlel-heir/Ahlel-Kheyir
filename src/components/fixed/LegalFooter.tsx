import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Send as Telegram,
  Heart,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { FooterData } from "@/types/schema";
import { Button } from "@/components/ui/button";

interface Props {
  data: FooterData;
}

export function CompactFooter({ data }: Props) {
  const year = new Date().getFullYear();
  const socials = [
    { key: "facebook", href: data.socialLinks.facebook, Icon: Facebook, label: "Facebook" },
    { key: "instagram", href: data.socialLinks.instagram, Icon: Instagram, label: "Instagram" },
    { key: "telegram", href: data.socialLinks.telegram, Icon: Telegram, label: "Telegram" },
    { key: "linkedin", href: data.socialLinks.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { key: "youtube", href: data.socialLinks.youtube, Icon: Youtube, label: "YouTube" },
  ].filter((social) => Boolean(social.href));
  const legalLinks = data.legalLinks ?? [];

  return (
    <footer className="border-t border-border bg-surface-dark text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border-b border-primary-foreground/10 pb-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-badge bg-primary text-primary-foreground">
                <Heart className="h-4 w-4" aria-hidden />
              </span>
              <p className="text-base font-bold tracking-tight text-primary-foreground">
                {data.orgName}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/70">
              {data.missionStatement}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="min-w-0 md:max-w-xs">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/50">
              Explore
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-primary-foreground/75">
              {data.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="transition-colors hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3 md:items-end">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/50">
              Take action
            </p>
            <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
              <Button asChild className="bg-urgent text-urgent-foreground hover:bg-urgent/90">
                <Link to="/donate">Donate now</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-primary-foreground/25 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <Link to="/volunteer">Volunteer</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-0 py-4 text-xs text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {data.orgName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            {legalLinks.map((link) => (
              <Link key={link.href} to={link.href} className="transition-colors hover:text-brand">
                {link.label}
              </Link>
            ))}
            {legalLinks.length < 2 &&
              data.quickLinks.slice(0, 2 - legalLinks.length).map((link) => (
                <Link key={link.href} to={link.href} className="transition-colors hover:text-brand">
                  {link.label}
                </Link>
              ))}
            {socials.length > 0 && (
              <div className="flex items-center gap-2 pl-1">
                {socials.map(({ key, href, Icon, label }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="flex size-8 items-center justify-center rounded-full border border-primary-foreground/15 text-primary-foreground/70 transition-colors hover:border-brand hover:text-brand"
                  >
                    <Icon className="size-3.5" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function LegalFooter({ data }: Props) {
  return <CompactFooter data={data} />;
}

export default LegalFooter;
