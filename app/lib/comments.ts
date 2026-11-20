import { createClient } from "./supabase/server";

export const MAX_COMMENT_LENGTH = 500;

export type CommentView = {
    id: number;
    body: string;
    createdAt: string;
    userId: string;
    author: string;
};

type Row = {
    id: number;
    body: string;
    created_at: string;
    user_id: string;
    profiles: { display_name: string } | null;
};

/** All comments for one recipe photo, newest first, joined with the author's profile */
export async function getComments(recipeId: number): Promise<CommentView[]> {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("comments")
        .select("id, body, created_at, user_id, profiles(display_name)")
        .eq("recipe_id", recipeId)
        .order("created_at", { ascending: false });

    if (error) throw error;

    return ((data ?? []) as unknown as Row[]).map((c) => ({
        id: c.id,
        body: c.body,
        createdAt: c.created_at,
        userId: c.user_id,
        author: c.profiles?.display_name ?? "Unknown user",
    }));
}