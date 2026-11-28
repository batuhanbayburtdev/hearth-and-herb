import Image from "next/image";
import Link from "next/link";
import RecipeGrid from "./components/RecipeGrid";
import { ClockIcon } from "./components/Icons";
import { categories } from "./data/recipes";
import { getRecipes } from "./lib/recipes";

export default async function Home() {
  const recipes = await getRecipes();
  const hero = recipes.find((r) => r.id === 1)!;
  const featured = recipes.filter((r) => [4, 5, 8].includes(r.id));
  const quick = recipes.filter((r) => r.prepTime + r.cookTime <= 30);

  return (
      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">Home cooking, made simple</p>
            <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.05] sm:text-6xl">
              Recipes worth <em className="text-terracotta">gathering</em> around
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">
              A hand-picked collection of everyday favourites, from slow weekend breakfasts to quick weeknight dinners.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/recipes" className="rounded-full bg-terracotta px-6 py-3 font-medium text-paper transition-colors hover:bg-terracotta-dark">
                Browse recipes
              </Link>
              <Link href="/about" className="rounded-full border border-ink/20 px-6 py-3 font-medium transition-colors hover:border-terracotta hover:text-terracotta">
                About the book
              </Link>
            </div>

            <dl className="mt-10 flex gap-10">
              {[
                { n: recipes.length, l: "Recipes" },
                { n: categories.length, l: "Categories" },
                { n: quick.length, l: "Under 30 min" },
              ].map((s) => (
                  <div key={s.l}>
                    <dt className="sr-only">{s.l}</dt>
                    <dd className="font-serif text-3xl font-bold">{s.n}</dd>
                    <p className="text-sm text-muted">{s.l}</p>
                  </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image src={hero.image} alt={hero.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <Link
                href={`/recipes/${hero.id}`}
                className="absolute -bottom-6 left-4 right-4 rounded-2xl border border-line bg-paper p-4 shadow-xl transition-transform hover:-translate-y-1 sm:left-auto sm:right-6 sm:w-72"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-olive">Today&apos;s pick</p>
              <p className="mt-1 font-serif text-lg font-bold">{hero.title}</p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <ClockIcon /> {hero.prepTime + hero.cookTime} min · Serves {hero.servings}
              </p>
            </Link>
          </div>
        </section>

        {/* Categories */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="mb-6 font-serif text-3xl font-bold">Browse by category</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((c) => {
              const items = recipes.filter((r) => r.category === c);
              return (
                  <Link key={c} href={`/recipes?category=${c.toLowerCase()}`} className="group relative aspect-square overflow-hidden rounded-2xl">
                    <Image src={items[0].image} alt={c} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                    <div className="absolute bottom-0 p-4 text-paper">
                      <p className="font-serif text-xl font-bold">{c}</p>
                      <p className="text-sm opacity-80">{items.length} {items.length === 1 ? "recipe" : "recipes"}</p>
                    </div>
                  </Link>
              );
            })}
          </div>
        </section>

        {/* Featured */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-6 flex items-end justify-between">
            <h2 className="font-serif text-3xl font-bold">Featured recipes</h2>
            <Link href="/recipes" className="text-sm font-medium text-terracotta hover:underline">View all →</Link>
          </div>
          <RecipeGrid recipes={featured} />
        </section>

        {/* Quick picks */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="font-serif text-3xl font-bold">Short on time?</h2>
          <p className="mb-6 mt-2 text-muted">Ready in 30 minutes or less.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {quick.map((r) => (
                <Link key={r.id} href={`/recipes/${r.id}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-paper p-3 transition-shadow hover:shadow-lg">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={r.image} alt={r.title} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-lg font-bold group-hover:text-terracotta">{r.title}</p>
                    <p className="flex items-center gap-1.5 text-sm text-muted">
                      <ClockIcon /> {r.prepTime + r.cookTime} min · {r.category}
                    </p>
                  </div>
                </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="rounded-[2rem] bg-ink px-6 py-14 text-center text-cream sm:px-12">
            <h2 className="font-serif text-3xl font-bold sm:text-4xl">Hungry yet?</h2>
            <p className="mx-auto mt-3 max-w-md text-cream/70">Pick a recipe, tick off your ingredients, and follow along step by step.</p>
            <Link href="/recipes" className="mt-8 inline-block rounded-full bg-terracotta px-6 py-3 font-medium text-paper hover:bg-terracotta-dark">
              Start cooking
            </Link>
          </div>
        </section>
      </main>
  );
}