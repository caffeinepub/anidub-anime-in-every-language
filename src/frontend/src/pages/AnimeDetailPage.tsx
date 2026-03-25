import { AnimeCard } from "@/components/AnimeCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { animeData } from "@/data/anime";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  Play,
  Plus,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const EPISODES_PER_PAGE = 24;

export function AnimeDetailPage() {
  const { id } = useParams({ from: "/anime/$id" });
  const navigate = useNavigate();
  const anime = animeData.find((a) => a.id === id);
  const [selectedLang, setSelectedLang] = useState("Hindi");
  const [epPage, setEpPage] = useState(1);

  if (!anime) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center" data-ocid="anime_detail.error_state">
          <p className="text-2xl font-bold">Anime not found</p>
          <Button className="mt-4" onClick={() => navigate({ to: "/" })}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const related = animeData
    .filter(
      (a) =>
        a.id !== anime.id && a.genres.some((g) => anime.genres.includes(g)),
    )
    .slice(0, 6);

  const totalEps = anime.episodeCount;
  const totalPages = Math.ceil(totalEps / EPISODES_PER_PAGE);
  const epStart = (epPage - 1) * EPISODES_PER_PAGE + 1;
  const epEnd = Math.min(epPage * EPISODES_PER_PAGE, totalEps);
  const episodes = Array.from(
    { length: epEnd - epStart + 1 },
    (_, i) => epStart + i,
  );

  const defaultLang = anime.dubbedLanguages.includes("Hindi")
    ? "Hindi"
    : anime.dubbedLanguages.includes("English")
      ? "English"
      : anime.dubbedLanguages[0];
  const activeLang = anime.dubbedLanguages.includes(selectedLang)
    ? selectedLang
    : defaultLang;

  return (
    <main>
      {/* Hero backdrop */}
      <section className="relative" style={{ height: "500px" }}>
        <img
          src={anime.heroImage}
          alt={anime.title}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, oklch(0.09 0.025 240) 0%, oklch(0.09 0.025 240 / 0.5) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.09 0.025 240 / 0.85) 0%, transparent 70%)",
          }}
        />

        <button
          type="button"
          onClick={() => navigate({ to: "/" })}
          className="absolute top-24 left-6 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="anime_detail.link"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-8 max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Badge className="mb-2 bg-primary/20 text-primary border-primary/30 text-xs">
              {anime.season}
            </Badge>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground">
              {anime.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-star fill-star" />
                <span className="font-semibold text-sm">{anime.rating}</span>
              </div>
              <span className="text-muted-foreground text-sm">&middot;</span>
              <span className="text-muted-foreground text-sm">
                {anime.releaseYear}
              </span>
              <span className="text-muted-foreground text-sm">&middot;</span>
              <span className="text-muted-foreground text-sm">
                {anime.type}
              </span>
              <span className="text-muted-foreground text-sm">&middot;</span>
              <span className="text-muted-foreground text-sm">
                {anime.episodeCount}{" "}
                {anime.type === "Movie" ? "Film" : "Episodes"}
              </span>
              {anime.genres.map((g) => (
                <Badge
                  key={g}
                  variant="outline"
                  className="text-xs border-border"
                >
                  {g}
                </Badge>
              ))}
            </div>
            <p className="mt-3 text-sm text-muted-foreground max-w-2xl line-clamp-3">
              {anime.description}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 py-8">
        {/* Controls */}
        <div className="flex flex-wrap gap-3 items-center mb-8">
          <Button
            onClick={() =>
              navigate({
                to: "/watch/$id/$episode",
                params: { id: anime.id, episode: "1" },
              })
            }
            className="bg-primary hover:bg-primary/80 gap-2 font-semibold"
            data-ocid="anime_detail.primary_button"
          >
            <Play className="h-4 w-4 fill-current" /> PLAY NOW
          </Button>
          <Button
            variant="outline"
            className="border-border gap-2"
            data-ocid="anime_detail.secondary_button"
          >
            <Plus className="h-4 w-4" /> My List
          </Button>

          {/* Language selector */}
          <div className="flex items-center gap-2 ml-auto">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Dub Language:</span>
            <Select
              value={activeLang}
              onValueChange={(v) => {
                setSelectedLang(v);
                setEpPage(1);
              }}
            >
              <SelectTrigger
                className="w-[160px] border-border"
                data-ocid="anime_detail.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {anime.dubbedLanguages.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Episode Grid */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
              Episodes
              {anime.type !== "Movie" && (
                <span className="ml-2 text-muted-foreground font-normal normal-case tracking-normal">
                  ({totalEps} total)
                </span>
              )}
            </h2>
            {totalPages > 1 && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>
                  EP {epStart}–{epEnd}
                </span>
                <button
                  type="button"
                  onClick={() => setEpPage((p) => Math.max(1, p - 1))}
                  disabled={epPage === 1}
                  className="p-1 rounded hover:bg-secondary disabled:opacity-30 transition-colors"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span>
                  {epPage} / {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => setEpPage((p) => Math.min(totalPages, p + 1))}
                  disabled={epPage === totalPages}
                  className="p-1 rounded hover:bg-secondary disabled:opacity-30 transition-colors"
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          {anime.type === "Movie" ? (
            <button
              type="button"
              onClick={() =>
                navigate({
                  to: "/watch/$id/$episode",
                  params: { id: anime.id, episode: "1" },
                })
              }
              className="flex items-center gap-4 p-4 rounded-lg hover:bg-secondary transition-colors w-full"
              style={{ backgroundColor: "oklch(0.17 0.038 240)" }}
              data-ocid="anime_detail.item.1"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                <Play className="h-5 w-5 text-primary fill-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">{anime.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Full Movie &middot; {activeLang} Dub
                </p>
              </div>
            </button>
          ) : (
            <>
              <div
                className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
                data-ocid="anime_detail.list"
              >
                {episodes.map((ep) => (
                  <button
                    type="button"
                    key={ep}
                    onClick={() =>
                      navigate({
                        to: "/watch/$id/$episode",
                        params: { id: anime.id, episode: String(ep) },
                      })
                    }
                    className="group p-3 rounded-lg text-left transition-colors hover:bg-primary/20"
                    style={{ backgroundColor: "oklch(0.17 0.038 240)" }}
                    data-ocid={`anime_detail.item.${ep}`}
                  >
                    <div className="h-8 w-8 rounded-lg bg-secondary flex items-center justify-center mb-2 group-hover:bg-primary/30 transition-colors">
                      <Play className="h-3.5 w-3.5 text-primary" />
                    </div>
                    <p className="text-xs font-semibold">EP {ep}</p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {activeLang}
                    </p>
                  </button>
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setEpPage((p) => Math.max(1, p - 1))}
                    disabled={epPage === 1}
                    className="flex items-center gap-1 px-3 py-1.5 rounded text-xs border border-border hover:bg-secondary disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="h-3 w-3" /> Prev
                  </button>
                  <span className="text-xs text-muted-foreground">
                    Page {epPage} of {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEpPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={epPage === totalPages}
                    className="flex items-center gap-1 px-3 py-1.5 rounded text-xs border border-border hover:bg-secondary disabled:opacity-30 transition-colors"
                  >
                    Next <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Related Anime */}
        {related.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-foreground mb-4">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {related.map((a, i) => (
                <AnimeCard key={a.id} anime={a} index={i + 1} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
