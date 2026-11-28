import Link from "next/link";
import Image from "next/image";
import { Recipe } from "../data/recipes";
import DifficultyBadge from "./DifficultyBadge";
import { ClockIcon, UsersIcon } from "./Icons";

export default function RecipeCard({ recipe, eager = false }: { recipe: Recipe; eager?: boolean }) {
    const total = recipe.prepTime + recipe.cookTime;

    return (
        <Link href={`/recipes/${recipe.id}`} data-testid={`recipe-card-${recipe.id}`} className="group block h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={recipe.image}
                        alt={recipe.title}
                        fill
                        loading={eager ? "eager" : "lazy"}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-terracotta">
            {recipe.category}
          </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-serif text-xl font-bold leading-snug transition-colors group-hover:text-terracotta">
                        {recipe.title}
                    </h3>
                    <p className="mb-4 mt-2 line-clamp-2 text-sm text-muted">{recipe.description}</p>

                    <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-sm text-muted">
                        <span className="flex items-center gap-1.5"><ClockIcon /> {total} min</span>
                        <span className="flex items-center gap-1.5"><UsersIcon /> {recipe.servings}</span>
                        <DifficultyBadge level={recipe.difficulty} />
                    </div>
                </div>
            </article>
        </Link>
    );
}