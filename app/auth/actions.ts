"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export type AuthState = { error?: string; email?: string; displayName?: string } | undefined;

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

    // Return the error together with what the user typed (except the password)
    const fail = (error: string): AuthState => ({ error, email, displayName });

    if (!captchaToken) return fail("Please complete the security check.");
    if (!email || !password) return fail("Email and password are required.");

    const strongPassword =
        password.length >= 8 &&
        /[a-z]/.test(password) &&
        /[A-Z]/.test(password) &&
        /\d/.test(password) &&
        /[^A-Za-z0-9]/.test(password);

    if (!strongPassword)
        return fail("Password must be at least 8 characters and include upper- and lowercase letters, a number and a symbol.");
    if (displayName.length > 40) return fail("Display name can be at most 40 characters.");

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName }, captchaToken },
    });

    if (error) return fail(error.message);
    if (!data.session) return fail("Account created. Please confirm your email, then log in.");

    revalidatePath("/", "layout");
    redirect(safeNext(formData.get("next")));
}

export async function signIn(_: AuthState, formData: FormData): Promise<AuthState> {
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const captchaToken = String(formData.get("cf-turnstile-response") ?? "");

    const fail = (error: string): AuthState => ({ error, email });

    if (!email || !password) return fail("Email and password are required.");
    if (!captchaToken) return fail("Please complete the security check.");

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password, options: { captchaToken } });
    if (error) {
        if (error.message.toLowerCase().includes("captcha")) return fail("Security check failed. Please try again.");
        return fail("Invalid email or password.");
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