import Link from "next/link";
import { categories, Category } from "../data/recipes";

export default function CategoryFilter({ active }: { active?: Category }) {
    const pill = (isActive: boolean) =>
        `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            isActive
                ? "border-terracotta bg-terracotta text-paper"
                : "border-line bg-paper text-muted hover:border-terracotta hover:text-terracotta"
        }`;

    return (
        <div className="mb-6 flex flex-wrap gap-2">
            <Link href="/recipes" className={pill(!active)}>All</Link>
            {categories.map((c) => (
                <Link key={c} href={`/recipes?category=${c.toLowerCase()}`} className={pill(active === c)}>
                    {c}
                </Link>
            ))}
        </div>
    );
}