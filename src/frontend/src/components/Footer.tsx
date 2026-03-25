import { Link } from "@tanstack/react-router";
import { SiDiscord, SiGithub, SiReddit, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  const socialLinks = [
    { icon: SiX, label: "X", href: "https://x.com" },
    { icon: SiGithub, label: "GitHub", href: "https://github.com" },
    { icon: SiDiscord, label: "Discord", href: "https://discord.com" },
    { icon: SiReddit, label: "Reddit", href: "https://reddit.com" },
  ];

  return (
    <footer
      className="border-t border-border mt-16"
      style={{ backgroundColor: "oklch(0.10 0.025 240)" }}
    >
      <div className="max-w-[1400px] mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          {/* Logo */}
          <div>
            <span className="text-2xl font-bold">
              <span className="text-foreground">ANI</span>
              <span className="text-primary">DUB</span>
            </span>
            <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
              Watch anime in every dubbed language
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {["About", "FAQ", "Contact", "Privacy", "Terms", "Sitemap"].map(
              (label) => (
                <Link
                  key={label}
                  to="/"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {label}
                </Link>
              ),
            )}
          </nav>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          &copy; {year}. Built with &#x2764;&#xfe0f; using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
