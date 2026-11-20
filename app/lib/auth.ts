import { cache } from "react";
import { createClient } from "./supabase/server";

/** The logged-in user (verified with Supabase), or null */
export const getUser = cache(async () => {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user;
});

/** User + their public profile (display name), or null when logged out */
export const getProfile = cache(async () => {
    const user = await getUser();
    if (!user) return null;

    const supabase = await createClient();
    const { data } = await supabase
        .from("profiles")
        .select("display_name, created_at")
        .eq("id", user.id)
        .single();

    return {
        user,
        displayName: (data?.display_name as string | undefined) ?? user.email ?? "User",
        memberSince: (data?.created_at as string | undefined) ?? user.created_at,
    };
});