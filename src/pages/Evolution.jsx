import { landCruiserEvolution } from "../lib/mock/evolution"

export default function Evolution() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-bold">Vehicle Evolution</h1>
      <p className="mt-2 text-white/50">Toyota Land Cruiser — 1951 → present</p>

      <div className="relative mt-12 space-y-10 border-l border-white/10 pl-8">
        {landCruiserEvolution.map((g) => (
          <div key={g.gen} className="relative">
            <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full bg-accent" />
            <div className="grid gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-5 sm:grid-cols-[200px_1fr]">
              <img src={g.image} alt={g.gen} className="h-32 w-full rounded-lg object-cover sm:h-full" />
              <div>
                <h3 className="text-xl font-bold">{g.gen}</h3>
                <p className="text-sm text-white/40">{g.years}</p>
                <p className="mt-2 text-white/70">{g.summary}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
