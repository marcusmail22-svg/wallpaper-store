
import Link from "next/link";

const categories = [
  { name: "Abstract", count: 24 },
  { name: "Nature", count: 36 },
  { name: "Minimal", count: 18 },
  { name: "Dark & Moody", count: 21 },
];

const featured = [
  {
    title: "Midnight Waves",
    category: "Abstract",
    price: "$4.99",
    from: "from-indigo-600",
    to: "to-purple-900",
  },
  {
    title: "Golden Hour",
    category: "Nature",
    price: "$4.99",
    from: "from-amber-500",
    to: "to-rose-700",
  },
  {
    title: "Quiet Lines",
    category: "Minimal",
    price: "$3.99",
    from: "from-slate-500",
    to: "to-slate-800",
  },
  {
    title: "Deep Forest",
    category: "Nature",
    price: "$4.99",
    from: "from-emerald-600",
    to: "to-teal-900",
  },
  {
    title: "Neon Dusk",
    category: "Dark & Moody",
    price: "$5.99",
    from: "from-fuchsia-600",
    to: "to-blue-900",
  },
  {
    title: "Soft Sand",
    category: "Minimal",
    price: "$3.99",
    from: "from-orange-300",
    to: "to-stone-600",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-xl font-semibold tracking-wide"
          >
            YOUR BRAND
          </Link>

          <nav className="flex items-center gap-6 text-sm text-neutral-300">
            <Link href="#featured" className="transition hover:text-white">
              Collections
            </Link>
            <Link href="#categories" className="transition hover:text-white">
              Categories
            </Link>
            <Link href="/login" className="transition hover:text-white">
              Log in
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 py-24 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-neutral-400">
            Premium Digital Wallpapers
          </p>

          <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
            Give your screen a
            <br />
            new look.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-neutral-400">
            High-resolution wallpapers for phone, tablet and desktop.
            Buy once, download instantly.
          </p>

          <Link
            href="#featured"
            className="mt-10 inline-block rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition hover:bg-neutral-200"
          >
            Browse Collection
          </Link>
        </section>

        {/* Categories */}
        <section
          id="categories"
          className="mx-auto max-w-6xl px-6 pb-16"
        >
          <h2 className="mb-6 text-2xl font-semibold">
            Categories
          </h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                href="#featured"
                className="rounded-xl border border-white/10 bg-white/5 p-5 transition hover:bg-white/10"
              >
                <p className="font-medium">{category.name}</p>
                <p className="mt-1 text-sm text-neutral-400">
                  {category.count} wallpapers
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Wallpapers */}
        <section
          id="featured"
          className="mx-auto max-w-6xl px-6 pb-24"
        >
          <h2 className="mb-6 text-2xl font-semibold">
            Featured Wallpapers
          </h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((wallpaper) => (
              <Link
                key={wallpaper.title}
                href="#featured"
                className="group block"
              >
                <div
                  className={`aspect-[4/5] rounded-2xl bg-gradient-to-br ${wallpaper.from} ${wallpaper.to} transition duration-300 group-hover:scale-[1.02]`}
                />

                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">
                      {wallpaper.title}
                    </p>
                    <p className="text-sm text-neutral-400">
                      {wallpaper.category}
                    </p>
                  </div>

                  <p className="text-sm text-neutral-300">
                    {wallpaper.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        id="footer"
        className="border-t border-white/10 py-8 text-center text-sm text-neutral-500"
      >
        © 2026 Your Brand. All rights reserved.
      </footer>
    </div>
  );
}
