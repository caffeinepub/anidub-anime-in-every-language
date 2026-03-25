import { AnimeCard } from "@/components/AnimeCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  allGenres,
  animeData,
  featuredAnime,
  recentlyAddedAnime,
  trendingAnime,
} from "@/data/anime";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Filter,
  MessageCircle,
  Play,
  Plus,
  Star,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const chatMessages = [
  {
    id: 1,
    user: "KazeRider",
    avatar: "KR",
    message: "Celestial Blades ep 18 was insane!",
    time: "2m ago",
    color: "#4F86FF",
  },
  {
    id: 2,
    user: "NightOwl99",
    avatar: "NO",
    message: "The fight scene was perfection",
    time: "4m ago",
    color: "#30D158",
  },
  {
    id: 3,
    user: "AnimeFan_DE",
    avatar: "AF",
    message: "German dub is finally out \uD83C\uDF89",
    time: "6m ago",
    color: "#F5C542",
  },
  {
    id: 4,
    user: "SakuraBlade",
    avatar: "SB",
    message: "Void Chronicles ending = mind blown",
    time: "9m ago",
    color: "#FF6B6B",
  },
  {
    id: 5,
    user: "TurboAce",
    avatar: "TA",
    message: "Anyone watching in Spanish dub?",
    time: "11m ago",
    color: "#A855F7",
  },
  {
    id: 6,
    user: "OtakuPrime",
    avatar: "OP",
    message: "The Ember Crown ep 12 leaked plot confirmed",
    time: "14m ago",
    color: "#4F86FF",
  },
  {
    id: 7,
    user: "MoonlitSamurai",
    avatar: "MS",
    message: "Dragon Emperor season 2 confirmed!!!",
    time: "17m ago",
    color: "#30D158",
  },
];

const continueWatching = [
  { anime: animeData[0], episode: 14, progress: 65 },
  { anime: animeData[3], episode: 7, progress: 32 },
];

export function HomePage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const navigate = useNavigate();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setHeroIndex((i) => (i + 1) % featuredAnime.length);
    }, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const heroAnime = featuredAnime[heroIndex];

  const filteredTrending = trendingAnime.filter((a) => {
    const genreMatch =
      selectedGenres.length === 0 ||
      a.genres.some((g) => selectedGenres.includes(g));
    const typeMatch = !selectedType || a.type === selectedType;
    return genreMatch && typeMatch;
  });

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  };

  return (
    <main>
      {/* Hero Banner */}
      <section
        className="relative w-full"
        style={{ height: "560px" }}
        data-ocid="hero.section"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={heroAnime.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img
              src={heroAnime.heroImage}
              alt={heroAnime.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.09 0.025 240 / 0.97) 0%, oklch(0.09 0.025 240 / 0.7) 50%, oklch(0.09 0.025 240 / 0.2) 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, oklch(0.09 0.025 240) 0%, transparent 40%)",
              }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Hero content */}
        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 max-w-[1400px] mx-auto">
          <motion.div
            key={`content-${heroAnime.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl"
          >
            <span className="text-xs font-bold tracking-widest text-primary uppercase">
              {heroAnime.season}
            </span>
            <h1 className="mt-2 text-4xl md:text-5xl font-bold text-foreground leading-tight">
              {heroAnime.title}
            </h1>
            <div className="flex items-center gap-3 mt-3">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-star fill-star" />
                <span className="text-sm font-semibold text-foreground">
                  {heroAnime.rating}
                </span>
              </div>
              {heroAnime.genres.slice(0, 3).map((g) => (
                <Badge
                  key={g}
                  variant="outline"
                  className="text-xs border-border text-muted-foreground"
                >
                  {g}
                </Badge>
              ))}
              <Badge
                variant="outline"
                className="text-xs border-border text-muted-foreground"
              >
                {heroAnime.type}
              </Badge>
            </div>
            <p className="mt-3 text-sm text-muted-foreground line-clamp-3 leading-relaxed">
              {heroAnime.description}
            </p>
            <div className="flex gap-3 mt-5">
              <Button
                onClick={() =>
                  navigate({
                    to: "/watch/$id/$episode",
                    params: { id: heroAnime.id, episode: "1" },
                  })
                }
                className="bg-primary hover:bg-primary/80 text-primary-foreground font-semibold gap-2"
                data-ocid="hero.primary_button"
              >
                <Play className="h-4 w-4 fill-current" /> PLAY NOW
              </Button>
              <Button
                variant="outline"
                className="border-border text-foreground hover:bg-secondary gap-2"
                data-ocid="hero.secondary_button"
              >
                <Plus className="h-4 w-4" /> ADD TO MY LIST
              </Button>
            </div>
          </motion.div>

          {/* Carousel dots */}
          <div className="flex gap-2 mt-6">
            {featuredAnime.map((anime, i) => (
              <button
                type="button"
                key={anime.id}
                onClick={() => setHeroIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === heroIndex ? "w-8 bg-primary" : "w-4 bg-muted-foreground/40"}`}
                data-ocid="hero.toggle"
                aria-label={`Go to ${anime.title}`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-6 mt-8">
        {/* Continue Watching */}
        <section data-ocid="continue_watching.section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
              Continue Watching
            </h2>
            <button
              type="button"
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              See All <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {continueWatching.map(({ anime, episode, progress }, i) => (
              <motion.div
                key={anime.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                data-ocid={`continue_watching.item.${i + 1}`}
              >
                <button
                  type="button"
                  onClick={() =>
                    navigate({
                      to: "/watch/$id/$episode",
                      params: { id: anime.id, episode: String(episode) },
                    })
                  }
                  className="w-full flex gap-4 p-4 rounded-lg text-left transition-colors hover:bg-secondary"
                  style={{ backgroundColor: "oklch(0.17 0.038 240)" }}
                >
                  <img
                    src={anime.thumbnail}
                    alt={anime.title}
                    className="w-28 h-16 object-cover rounded-md shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      {anime.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Episode {episode}
                    </p>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>Progress</span>
                        <span>{progress}%</span>
                      </div>
                      <Progress value={progress} className="h-1" />
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Three-column section */}
        <section
          className="mt-10 grid grid-cols-1 lg:grid-cols-[220px_1fr_280px] gap-6"
          data-ocid="trending.section"
        >
          {/* Filter sidebar */}
          <aside>
            <div
              className="sticky top-20 p-4 rounded-lg"
              style={{ backgroundColor: "oklch(0.17 0.038 240)" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <Filter className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold uppercase tracking-wider">
                  Filters
                </span>
              </div>

              {/* Genres */}
              <div className="mb-5">
                <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-2">
                  Genres
                </p>
                <div className="flex flex-col gap-1">
                  {allGenres.slice(0, 8).map((genre) => (
                    <button
                      type="button"
                      key={genre}
                      onClick={() => toggleGenre(genre)}
                      className={`text-left text-xs px-2 py-1.5 rounded transition-colors ${
                        selectedGenres.includes(genre)
                          ? "bg-primary text-primary-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }`}
                      data-ocid="trending.toggle"
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type */}
              <div className="mb-5">
                <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground mb-2">
                  Type
                </p>
                <div className="flex gap-2">
                  {([null, "Series", "Movie"] as const).map((type) => (
                    <button
                      type="button"
                      key={type ?? "all"}
                      onClick={() => setSelectedType(type)}
                      className={`text-xs px-3 py-1 rounded-full border transition-colors ${
                        selectedType === type
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground hover:border-primary/50"
                      }`}
                      data-ocid="trending.tab"
                    >
                      {type ?? "All"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Trending Grid */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
                Trending Now
              </h2>
              <button
                type="button"
                onClick={() =>
                  navigate({ to: "/browse", search: { q: undefined } })
                }
                className="text-xs text-primary hover:underline flex items-center gap-1"
                data-ocid="trending.link"
              >
                View All <ChevronRight className="h-3 w-3" />
              </button>
            </div>
            {filteredTrending.length === 0 ? (
              <div
                className="text-center py-12 text-muted-foreground"
                data-ocid="trending.empty_state"
              >
                No results for selected filters
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredTrending.map((anime, i) => (
                  <AnimeCard key={anime.id} anime={anime} index={i + 1} />
                ))}
              </div>
            )}
          </div>

          {/* Live Discussions */}
          <aside>
            <div
              className="sticky top-20 rounded-lg overflow-hidden"
              style={{ backgroundColor: "oklch(0.17 0.038 240)" }}
            >
              <div className="flex items-center gap-2 p-4 border-b border-border">
                <span className="h-2 w-2 rounded-full bg-live-green animate-pulse" />
                <MessageCircle className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold uppercase tracking-wider">
                  Live Discussions
                </span>
              </div>
              <ScrollArea className="h-[380px]">
                <div className="p-3 flex flex-col gap-3">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex gap-2">
                      <Avatar className="h-7 w-7 shrink-0">
                        <AvatarImage
                          src={`https://picsum.photos/seed/${msg.user}/40/40`}
                        />
                        <AvatarFallback
                          style={{
                            backgroundColor: msg.color,
                            fontSize: "10px",
                            color: "white",
                          }}
                        >
                          {msg.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <span
                            className="text-xs font-semibold"
                            style={{ color: msg.color }}
                          >
                            {msg.user}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-xs text-foreground/90 mt-0.5 break-words">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="p-3 border-t border-border">
                <input
                  placeholder="Join the discussion..."
                  className="w-full text-xs px-3 py-2 rounded bg-secondary border border-border text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors"
                  data-ocid="chat.input"
                />
              </div>
            </div>
          </aside>
        </section>

        {/* Recently Added */}
        <section className="mt-10" data-ocid="recently_added.section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
              Recently Added
            </h2>
            <button
              type="button"
              onClick={() =>
                navigate({ to: "/browse", search: { q: undefined } })
              }
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              See All <ChevronRight className="h-3 w-3" />
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recentlyAddedAnime.map((anime, i) => (
              <AnimeCard key={anime.id} anime={anime} index={i + 1} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
