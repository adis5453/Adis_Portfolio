"use client";
import { Twitter, Linkedin, Github, Mail, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

interface FooterProps {
  brandName?: string;
  brandDescription?: string;
  socialLinks?: SocialLink[];
  navLinks?: FooterLink[];
  className?: string;
}

export const Footer = ({
  brandName = "Aditya Singh",
  brandDescription = "Full Stack Developer — React, Node.js & Spring Boot",
  socialLinks,
  navLinks,
  className,
}: FooterProps) => {
  const defaultSocialLinks: SocialLink[] = [
    { icon: <Github className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:Adis5453@gmail.com", label: "Email" },
  ];

  const defaultNavLinks: FooterLink[] = [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "mailto:Adis5453@gmail.com" },
  ];

  const socials = socialLinks || defaultSocialLinks;
  const links = navLinks || defaultNavLinks;

  return (
    <footer className={cn("relative overflow-hidden bg-background border-t border-border", className)}>
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-16 pb-8">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2">
              <Code2 className="w-5 h-5 text-primary" />
              <span className="text-lg font-bold text-foreground">{brandName}</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm">{brandDescription}</p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground transition-all duration-300 hover:text-foreground hover:border-foreground/30 hover:scale-110"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
        </div>
      </div>

      {/* Large background text */}
      <div className="absolute inset-x-0 bottom-8 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[8rem] md:text-[12rem] lg:text-[16rem] font-black text-foreground/[0.02] whitespace-nowrap leading-none tracking-tighter">
          {brandName.toUpperCase()}
        </span>
      </div>
    </footer>
  );
};

