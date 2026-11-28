"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export type AuthState = { error?: string } | undefined;

/** Only allow redirects to our own pages (prevents open-redirect attacks) */
function safeNext(value: FormDataEntryValue | null) {
    const v = String(value ?? "");
    return v.startsWith("/") && !v.startsWith("//") ? v : "/account";
}

export async function signUp(_: AuthState, formData: FormData): Promise<AuthState> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const displayName = String(formData.get("displayName") ?? "").trim();
    const captchaToken = String(formData.get("cf-turnstile-response") ?? "");
    if (!captchaToken) return { error: "Please complete the security check." };
    if (!email || !password) return { error: "Email and password are required." };
    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password))
        return { error: "Password must be at least 8 characters and contain letters and numbers." };
    if (displayName.length > 40) return { error: "Display name can be at most 40 characters." };

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName }, captchaToken },
    });

    if (error) return { error: error.message };
    if (!data.session) return { error: "Account created. Please confirm your email, then log in." };

    revalidatePath("/", "layout");
    redirect(safeNext(formData.get("next")));
}

export async function signIn(_: AuthState, formData: FormData): Promise<AuthState> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    if (!email || !password) return { error: "Email and password are required." };
    const captchaToken = String(formData.get("cf-turnstile-response") ?? "");
    if (!captchaToken) return { error: "Please complete the security check." };

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password, options: { captchaToken } });
    if (error) {
        if (error.message.toLowerCase().includes("captcha")) return { error: "Security check failed. Please try again." };
        return { error: "Invalid email or password." };
    }

    revalidatePath("/", "layout");
    redirect(safeNext(formData.get("next")));
}

export async function signOut() {
    const supabase = await createClient();
    await supabase.auth.signOut();
    revalidatePath("/", "layout");
    redirect("/");
}