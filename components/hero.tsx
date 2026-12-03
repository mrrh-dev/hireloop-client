import { Search, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

const trending = ["Product Designer", "Software Engineer", "Data Analyst", "Product Manager"]

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:py-28">
      {/* Globe background */}
      <img
        src="/images/globe.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 mx-auto w-full max-w-5xl translate-y-1/3 select-none opacity-80"
      />
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Trending badge */}
        <div className="mb-6 flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Trending Position</span>
          <span className="hidden h-3 w-px bg-border sm:block" />
          <span className="hidden sm:block">Product Designer</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Find Your Dream Job Today
        </h1>

        {/* Subheadline */}
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role faster.
        </p>

        {/* Search bar */}
        <div className="mt-8 w-full max-w-2xl rounded-2xl border border-border bg-card p-2 shadow-lg">
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 px-3 py-2">
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                type="text"
                placeholder="Job title, skill or company"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="hidden w-px bg-border sm:block" />
            <div className="flex flex-1 items-center gap-2 px-3 py-2">
              <MapPin className="size-4 shrink-0 text-muted-foreground" />
              <input
                type="text"
                placeholder="Location or Remote"
                className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <Button size="lg" className="sm:px-6">
              <Search className="size-4" />
              Search
            </Button>
          </div>
        </div>

        {/* Trending chips */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-muted-foreground">Popular:</span>
          {trending.map((tag) => (
            <span
              key={tag}
              className="cursor-pointer rounded-full border border-border px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
