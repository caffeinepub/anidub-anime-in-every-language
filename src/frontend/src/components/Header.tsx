import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, Globe, Menu, Search, User, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "HOME", to: "/" as const },
  { label: "ANIME", to: "/browse" as const, search: {} },
  { label: "MOVIES", to: "/browse" as const, search: {} },
  { label: "GENRES", to: "/browse" as const, search: {} },
  { label: "POPULAR", to: "/browse" as const, search: {} },
  { label: "MY LIST", to: "/browse" as const, search: {} },
];

export function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/browse", search: { q: searchQuery.trim() || undefined } });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        backgroundColor: "oklch(0.11 0.028 240 / 0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid oklch(0.26 0.05 240)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-1 shrink-0"
          data-ocid="nav.link"
        >
          <span className="text-2xl font-bold tracking-tight">
            <span className="text-foreground">ANI</span>
            <span className="text-primary">DUB</span>
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-sm ml-4"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              data-ocid="header.search_input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anime..."
              className="pl-9 bg-secondary border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>
        </form>

        {/* Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
          {navLinks.map((link) =>
            link.to === "/" ? (
              <Link
                key={link.label}
                to="/"
                className="px-3 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.label}
                to="/browse"
                search={{ q: undefined }}
                className="px-3 py-1.5 text-xs font-semibold tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>

        {/* Right utilities */}
        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
          >
            <Globe className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
          >
            <Bell className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-foreground"
          >
            <User className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-muted-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden px-4 pb-4 border-t border-border">
          <form onSubmit={handleSearch} className="mt-3 mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search anime..."
                className="pl-9 bg-secondary border-border"
              />
            </div>
          </form>
          <nav className="flex flex-col gap-1">
            <Link
              to="/"
              className="px-2 py-2 text-sm font-semibold tracking-widest text-muted-foreground hover:text-foreground"
              onClick={() => setMobileOpen(false)}
            >
              HOME
            </Link>
            {["ANIME", "MOVIES", "GENRES", "POPULAR", "MY LIST"].map(
              (label) => (
                <Link
                  key={label}
                  to="/browse"
                  search={{ q: undefined }}
                  className="px-2 py-2 text-sm font-semibold tracking-widest text-muted-foreground hover:text-foreground"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              ),
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
