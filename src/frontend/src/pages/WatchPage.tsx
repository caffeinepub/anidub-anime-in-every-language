import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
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
  Globe,
  Maximize,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { useState } from "react";

export function WatchPage() {
  const { id, episode } = useParams({ from: "/watch/$id/$episode" });
  const navigate = useNavigate();
  const anime = animeData.find((a) => a.id === id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLang, setSelectedLang] = useState("Hindi");

  if (!anime) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center" data-ocid="watch.error_state">
          <p className="text-2xl font-bold">Content not found</p>
          <Button className="mt-4" onClick={() => navigate({ to: "/" })}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const currentEp = Number.parseInt(episode, 10);
  const totalEps = anime.episodeCount;
  const defaultLang = anime.dubbedLanguages.includes("Hindi")
    ? "Hindi"
    : anime.dubbedLanguages.includes("English")
      ? "English"
      : anime.dubbedLanguages[0];
  const activeLang = anime.dubbedLanguages.includes(selectedLang)
    ? selectedLang
    : defaultLang;

  const togglePlay = () => setIsPlaying((p) => !p);

  return (
    <main
      className="h-screen flex flex-col"
      style={{ backgroundColor: "oklch(0.07 0.018 240)" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center gap-4 px-6 h-14 border-b border-border shrink-0"
        style={{ backgroundColor: "oklch(0.11 0.028 240)" }}
      >
        <button
          type="button"
          onClick={() =>
            navigate({ to: "/anime/$id", params: { id: anime.id } })
          }
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          data-ocid="watch.link"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>
        <div className="flex-1">
          <p className="text-sm font-semibold text-foreground">{anime.title}</p>
          <p className="text-xs text-muted-foreground">
            {anime.type === "Movie" ? "Full Movie" : `Episode ${currentEp}`}{" "}
            &middot; {activeLang} Dub
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <Select value={activeLang} onValueChange={setSelectedLang}>
            <SelectTrigger
              className="w-[140px] h-8 text-xs border-border"
              data-ocid="watch.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {anime.dubbedLanguages.map((lang) => (
                <SelectItem key={lang} value={lang} className="text-xs">
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Player area */}
        <div className="flex-1 flex flex-col">
          {/* Video canvas */}
          <div
            className="flex-1 flex items-center justify-center relative select-none"
            style={{ background: "oklch(0.06 0.015 240)" }}
            data-ocid="watch.canvas_target"
          >
            <img
              src={anime.heroImage}
              alt={anime.title}
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
              <button
                type="button"
                className="h-20 w-20 rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-glow cursor-pointer"
                style={{ backgroundColor: "oklch(0.52 0.22 264 / 0.9)" }}
                onClick={togglePlay}
                data-ocid="watch.primary_button"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="h-8 w-8 text-white fill-white" />
                ) : (
                  <Play className="h-8 w-8 text-white fill-white ml-1" />
                )}
              </button>
              {!isPlaying && (
                <p className="text-sm text-muted-foreground">
                  {anime.type === "Movie"
                    ? anime.title
                    : `Episode ${currentEp} \u2014 ${anime.title}`}{" "}
                  &middot; {activeLang} Dub
                </p>
              )}
            </div>
          </div>

          {/* Controls bar */}
          <div
            className="px-6 py-3 border-t border-border flex items-center gap-4 shrink-0"
            style={{ backgroundColor: "oklch(0.11 0.028 240)" }}
          >
            {currentEp > 1 && (
              <button
                type="button"
                onClick={() =>
                  navigate({
                    to: "/watch/$id/$episode",
                    params: { id: anime.id, episode: String(currentEp - 1) },
                  })
                }
                className="text-muted-foreground hover:text-foreground"
                data-ocid="watch.pagination_prev"
                aria-label="Previous episode"
              >
                <SkipBack className="h-5 w-5" />
              </button>
            )}
            <button
              type="button"
              className="h-9 w-9 rounded-full flex items-center justify-center bg-primary"
              onClick={togglePlay}
              data-ocid="watch.toggle"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 text-white fill-white" />
              ) : (
                <Play className="h-4 w-4 text-white fill-white ml-0.5" />
              )}
            </button>
            {currentEp < totalEps && (
              <button
                type="button"
                onClick={() =>
                  navigate({
                    to: "/watch/$id/$episode",
                    params: { id: anime.id, episode: String(currentEp + 1) },
                  })
                }
                className="text-muted-foreground hover:text-foreground"
                data-ocid="watch.pagination_next"
                aria-label="Next episode"
              >
                <SkipForward className="h-5 w-5" />
              </button>
            )}
            <Volume2 className="h-5 w-5 text-muted-foreground ml-2" />
            <div className="flex-1 h-1 rounded-full bg-secondary mx-2">
              <div className="h-full w-0 rounded-full bg-primary" />
            </div>
            <span className="text-xs text-muted-foreground">00:00 / 24:00</span>
            <Maximize className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Episode list sidebar */}
        {anime.type !== "Movie" && (
          <div
            className="w-72 border-l border-border shrink-0 flex flex-col"
            style={{ backgroundColor: "oklch(0.11 0.028 240)" }}
          >
            <div className="p-4 border-b border-border">
              <p className="text-sm font-bold uppercase tracking-wider">
                Episodes
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activeLang} Dub &middot; {totalEps} Episodes
              </p>
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2 flex flex-col gap-1">
                {Array.from({ length: totalEps }, (_, i) => i + 1).map((ep) => (
                  <button
                    type="button"
                    key={ep}
                    onClick={() =>
                      navigate({
                        to: "/watch/$id/$episode",
                        params: { id: anime.id, episode: String(ep) },
                      })
                    }
                    className={`flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                      ep === currentEp
                        ? "bg-primary/20 border border-primary/30"
                        : "hover:bg-secondary"
                    }`}
                    data-ocid={`watch.item.${ep}`}
                  >
                    <div
                      className={`h-8 w-8 rounded flex items-center justify-center text-xs font-bold shrink-0 ${
                        ep === currentEp
                          ? "bg-primary text-white"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {ep}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        Episode {ep}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        {activeLang}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </div>
    </main>
  );
}
