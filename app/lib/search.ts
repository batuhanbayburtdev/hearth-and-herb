import { Recipe } from "../data/recipes";

export const MIN_QUERY_LENGTH = 2;
export const MAX_QUERY_LENGTH = 50;

/** lowercase, strip accents, trim and collapse whitespace */
export function normalize(text: string): string {
    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/ı/g, "i")
        .trim()
        .replace(/\s+/g, " ");
}

/**
 * Matches title, description, category and ingredients.
 * Every word of the query must appear (any order).
 * Queries shorter than MIN_QUERY_LENGTH return all recipes;
 * input is capped at MAX_QUERY_LENGTH characters.
 */
export function searchRecipes(recipes: Recipe[], query: string): Recipe[] {
    const q = normalize(query.slice(0, MAX_QUERY_LENGTH));
    if (q.length < MIN_QUERY_LENGTH) return recipes;

    const words = q.split(" ");
    return recipes.filter((r) => {
        const haystack = normalize([r.title, r.description, r.category, ...r.ingredients].join(" "));
        return words.every((w) => haystack.includes(w));
    });
}