"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "../lib/supabase/server";
import { getRecipe } from "../lib/recipes";
import { MAX_COMMENT_LENGTH } from "../lib/comments";

export type CommentState = { error?: string; ok?: boolean } | undefined;

export async function addComment(_: CommentState, formData: FormData): Promise<CommentState> {
    const recipeId = Number(formData.get("recipeId"));
    const body = String(formData.get("body") ?? "").trim();

    if (!Number.isInteger(recipeId) || !(await getRecipe(recipeId))) return { error: "This recipe does not exist." };
    if (!body) return { error: "Comment cannot be empty." };
    if (body.length > MAX_COMMENT_LENGTH) return { error: `Comment can be at most ${MAX_COMMENT_LENGTH} characters.` };

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { error: "You must be logged in to comment." };

    // user_id is deliberately NOT sent: the database fills it in from the session (auth.uid())
    const { error } = await supabase.from("comments").insert({ recipe_id: recipeId, body });
    if (error) {
        if (error.message.startsWith("Too many comments")) return { error: error.message };
        return { error: "Could not save your comment. Please try again." };
    }

    revalidatePath(`/recipes/${recipeId}`);
    return { ok: true };
}

export async function deleteComment(formData: FormData) {
    const commentId = Number(formData.get("commentId"));
    const recipeId = Number(formData.get("recipeId"));

    const supabase = await createClient();
    // Row Level Security only lets this delete the user's OWN comment
    await supabase.from("comments").delete().eq("id", commentId);

    revalidatePath(`/recipes/${recipeId}`);
}