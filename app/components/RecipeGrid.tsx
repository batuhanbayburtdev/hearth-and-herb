import { Recipe } from "../data/recipes";
import RecipeCard from "./RecipeCard";

export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
    if (recipes.length === 0) {
        return <p className="py-16 text-center text-muted">No recipes in this category yet.</p>;
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((r, i) => (
                <RecipeCard key={r.id} recipe={r} eager={i < 3} />
            ))}
        </div>
    );
}