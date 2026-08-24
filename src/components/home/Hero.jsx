import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-white/60">
          Kenya · East Africa · Global
        </p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          THE WORLD OF MOTORS,<br />IN MOTION.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-white/60">
          Automotive media, vehicle discovery and marketplace — built for people who love vehicles.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/vehicles" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black hover:bg-white/90">
            Explore Vehicles
          </Link>
          <Link to="/evolution" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10">
            Discover Automotive History
          </Link>
          <Link to="/for-sale" className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold hover:bg-white/10">
            Vehicles For Sale
          </Link>
        </div>
      </div>
    </section>
  )
}
