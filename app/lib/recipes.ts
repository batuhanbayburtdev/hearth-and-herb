import { cache } from "react";
import { createClient } from "./supabase/server";
import { publicUrl } from "./r2";
import type { Recipe } from "../data/recipes";

type Row = {
    id: number;
    title: string;
    description: string;
    image: string; // R2 object key
    category: Recipe["category"];
    difficulty: Recipe["difficulty"];
    prep_time: number;
    cook_time: number;
    servings: number;
    ingredients: string[];
    steps: string[];
};

const toRecipe = (r: Row): Recipe => ({
    id: r.id,
    title: r.title,
    description: r.description,
    image: publicUrl(r.image),
    category: r.category,
    difficulty: r.difficulty,
    prepTime: r.prep_time,
    cookTime: r.cook_time,
    servings: r.servings,
    ingredients: r.ingredients,
    steps: r.steps,
});

/** All recipes from Postgres; photo keys become public R2 URLs */
export const getRecipes = cache(async (): Promise<Recipe[]> => {
    const supabase = await createClient();
    const { data, error } = await supabase.from("recipes").select("*").order("id");
    if (error) throw error;
    return (data as Row[]).map(toRecipe);
});

export async function getRecipe(id: number): Promise<Recipe | undefined> {
    if (!Number.isInteger(id)) return undefined;
    const supabase = await createClient();
    const { data, error } = await supabase.from("recipes").select("*").eq("id", id).maybeSingle();
    if (error) throw error;
    return data ? toRecipe(data as Row) : undefined;
}