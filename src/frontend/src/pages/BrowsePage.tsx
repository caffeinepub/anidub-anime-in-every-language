import { AnimeCard } from "@/components/AnimeCard";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { allGenres, allLanguages, animeData } from "@/data/anime";
import { Search } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

export function BrowsePage() {
  const [query, setQuery] = useState("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedLang, setSelectedLang] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return animeData.filter((a) => {
      const matchQ =
        !query || a.title.toLowerCase().includes(query.toLowerCase());
      const matchGenre =
        selectedGenres.length === 0 ||
        a.genres.some((g) => selectedGenres.includes(g));
      const matchLang =
        !selectedLang || a.dubbedLanguages.includes(selectedLang);
      const matchType = !selectedType || a.type === selectedType;
      return matchQ && matchGenre && matchLang && matchType;
    });
  }, [query, selectedGenres, selectedLang, selectedType]);

  const toggleGenre = (g: string) =>
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
    );

  return (
    <main className="max-w-[1400px] mx-auto px-6 pt-24 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Browse Anime
        </h1>
        <p className="text-muted-foreground text-sm mb-6">
          {filtered.length} titles available in every dubbed language
        </p>
      </motion.div>

      {/* Filters row */}
      <div
        className="flex flex-col md:flex-row gap-4 mb-6"
        data-ocid="browse.section"
      >
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            data-ocid="browse.search_input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title..."
            className="pl-9 bg-secondary border-border"
          />
        </div>

        {/* Language filter */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-muted-foreground shrink-0">
            Language:
          </span>
          {allLanguages.slice(0, 6).map((lang) => (
            <button
              type="button"
              key={lang}
              onClick={() =>
                setSelectedLang(selectedLang === lang ? null : lang)
              }
              className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${
                selectedLang === lang
                  ? "border-primary bg-primary text-white"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
              data-ocid="browse.tab"
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Type filter */}
        <div className="flex gap-2 items-center">
          <span className="text-xs text-muted-foreground shrink-0">Type:</span>
          {([null, "Series", "Movie"] as const).map((type) => (
            <button
              type="button"
              key={type ?? "all"}
              onClick={() => setSelectedType(type)}
              className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                selectedType === type
                  ? "border-primary bg-primary text-white"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
              data-ocid="browse.tab"
            >
              {type ?? "All"}
            </button>
          ))}
        </div>
      </div>

      {/* Genre pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        {allGenres.map((genre) => (
          <Badge
            key={genre}
            onClick={() => toggleGenre(genre)}
            variant={selectedGenres.includes(genre) ? "default" : "outline"}
            className={`cursor-pointer text-xs transition-colors ${
              selectedGenres.includes(genre)
                ? "bg-primary text-white border-primary"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
            data-ocid="browse.toggle"
          >
            {genre}
          </Badge>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-24 text-muted-foreground"
          data-ocid="browse.empty_state"
        >
          <Search className="h-12 w-12 mb-4 opacity-30" />
          <p className="text-lg font-semibold">No results found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
          data-ocid="browse.list"
        >
          {filtered.map((anime, i) => (
            <motion.div
              key={anime.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
            >
              <AnimeCard anime={anime} index={i + 1} />
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
