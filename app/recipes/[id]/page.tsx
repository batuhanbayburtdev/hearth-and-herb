import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRecipe, getRecipes } from "@/app/lib/recipes";
import { SITE_NAME } from "@/app/data/site";
import DifficultyBadge from "@/app/components/DifficultyBadge";
import IngredientChecklist from "@/app/components/IngredientChecklist";
import RecipeGrid from "@/app/components/RecipeGrid";
import CommentsSection from "@/app/components/CommentsSection";

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
    const { id } = await params;
    const recipe = await getRecipe(Number(id));
    return { title: recipe ? `${recipe.title} | ${SITE_NAME}` : "Recipe not found" };
}

export default async function RecipeDetailPage({ params }: Props) {
    const { id } = await params;
    const recipe = await getRecipe(Number(id));
    if (!recipe) notFound();

    const recipes = await getRecipes();

    const stats = [
        { label: "Prep", value: `${recipe.prepTime} min` },
        { label: "Cook", value: recipe.cookTime ? `${recipe.cookTime} min` : "None" },
        { label: "Total", value: `${recipe.prepTime + recipe.cookTime} min` },
        { label: "Serves", value: recipe.servings },
    ];

    const related = recipes
        .filter((r) => r.id !== recipe.id)
        .sort((a, b) => Number(b.category === recipe.category) - Number(a.category === recipe.category))
        .slice(0, 3);

    return (
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
            <Link href="/recipes" className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-terracotta">
                ← Back to recipes
            </Link>

            <section className="grid items-center gap-8 lg:grid-cols-2">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
                    <Image src={recipe.image} alt={recipe.title} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>

                <div>
                    <div className="flex items-center gap-3">
                        <Link
                            href={`/recipes?category=${recipe.category.toLowerCase()}`}
                            className="text-sm font-semibold uppercase tracking-widest text-terracotta hover:underline"
                        >
                            {recipe.category}
                        </Link>
                        <DifficultyBadge level={recipe.difficulty} />
                    </div>

                    <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">{recipe.title}</h1>
                    <p className="mt-4 text-lg text-muted">{recipe.description}</p>

                    <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {stats.map((s) => (
                            <div key={s.label} className="rounded-2xl border border-line bg-paper p-4 text-center">
                                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{s.label}</dt>
                                <dd className="mt-1 font-serif text-xl font-bold">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            <section className="mt-14 grid gap-10 lg:grid-cols-[1fr_2fr]">
                <aside className="h-fit rounded-3xl border border-line bg-paper p-6 lg:sticky lg:top-24">
                    <IngredientChecklist items={recipe.ingredients} />
                </aside>

                <div>
                    <h2 className="mb-6 font-serif text-2xl font-bold">Method</h2>
                    <ol className="space-y-6">
                        {recipe.steps.map((step, i) => (
                            <li key={i} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terracotta font-serif text-lg font-bold text-paper">
                  {i + 1}
                </span>
                                <p className="pt-2 leading-relaxed">{step}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
            <CommentsSection recipeId={recipe.id} />

            <section className="mt-20">
                <h2 className="mb-6 font-serif text-3xl font-bold">You might also like</h2>
                <RecipeGrid recipes={related} />
            </section>
        </main>
    );
}