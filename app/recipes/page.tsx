import CategoryFilter from "../components/CategoryFilter";
import RecipeBrowser from "../components/RecipeBrowser";
import { categories } from "../data/recipes";
import { getRecipes } from "../lib/recipes";

type Props = {
    searchParams: Promise<{ category?: string }>;
};

export default async function RecipesPage({ searchParams }: Props) {
    const { category } = await searchParams;
    const recipes = await getRecipes();
    const active = categories.find((c) => c.toLowerCase() === category?.toLowerCase());
    const list = active ? recipes.filter((r) => r.category === active) : recipes;

    return (
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <header className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">The collection</p>
                <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">All Recipes</h1>
                <p className="mt-3 max-w-2xl text-muted">
                    Tried-and-true dishes from breakfast to dessert. Pick a category or browse them all.
                </p>
            </header>

            <CategoryFilter active={active} />

            <RecipeBrowser recipes={list} />
        </main>
    );
}