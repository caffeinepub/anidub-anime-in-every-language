import { Badge } from "@/components/ui/badge";
import type { Anime } from "@/data/anime";
import { Link } from "@tanstack/react-router";
import { Play, Star } from "lucide-react";

interface AnimeCardProps {
  anime: Anime;
  index?: number;
}

export function AnimeCard({ anime, index = 1 }: AnimeCardProps) {
  const hasDub = anime.dubbedLanguages.includes("English");

  return (
    <Link
      to="/anime/$id"
      params={{ id: anime.id }}
      className="group relative block"
      data-ocid={`anime.item.${index}`}
    >
      <div className="relative rounded-lg overflow-hidden aspect-[2/3] bg-card shadow-card">
        <img
          src={anime.thumbnail}
          alt={anime.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <div className="p-4 rounded-full bg-primary/90 shadow-glow">
            <Play className="h-6 w-6 text-white fill-white" />
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-1">
          <Badge
            className="text-[10px] font-bold px-1.5 py-0.5"
            style={{
              backgroundColor: hasDub
                ? "oklch(0.52 0.22 264)"
                : "oklch(0.40 0.10 240)",
              color: "white",
              border: "none",
            }}
          >
            {hasDub ? "DUB" : "SUB"}
          </Badge>
        </div>

        {/* Language count */}
        <div className="absolute top-2 right-2">
          <Badge
            variant="secondary"
            className="text-[10px] px-1.5 py-0.5 bg-black/60 text-foreground border-none"
          >
            {anime.dubbedLanguages.length} Lang
          </Badge>
        </div>
      </div>

      {/* Info below poster */}
      <div className="mt-2 px-0.5">
        <p className="text-xs font-semibold text-foreground truncate">
          {anime.title}
        </p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <Star className="h-3 w-3 text-star fill-star shrink-0" />
          <span className="text-xs text-muted-foreground">{anime.rating}</span>
          <span className="text-xs text-muted-foreground">·</span>
          <span className="text-xs text-muted-foreground">
            {anime.releaseYear}
          </span>
        </div>
      </div>
    </Link>
  );
}
