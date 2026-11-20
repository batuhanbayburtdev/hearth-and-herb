import { Difficulty } from "../data/recipes";

const styles: Record<Difficulty, string> = {
    Easy: "bg-olive/15 text-olive",
    Medium: "bg-saffron/20 text-amber-800",
    Hard: "bg-terracotta/15 text-terracotta-dark",
};

export default function DifficultyBadge({ level }: { level: Difficulty }) {
    return (
        <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[level]}`}>
      {level}
    </span>
    );
}