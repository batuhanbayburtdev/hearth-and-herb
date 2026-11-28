"use client";

import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import type { AuthState } from "../auth/actions";

type Props = {
    mode: "login" | "register";
    action: (state: AuthState, formData: FormData) => Promise<AuthState>;
    next?: string;
};

const input =
    "w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20";

export default function AuthForm({ mode, action, next }: Props) {
    const [state, formAction, pending] = useActionState(action, undefined);
    const turnstileRef = useRef<TurnstileInstance>(null);

// A CAPTCHA token works only once: get a fresh one after a failed attempt
    useEffect(() => {
        if (state?.error) turnstileRef.current?.reset();
    }, [state]);
    const isRegister = mode === "register";
    const nextQuery = next ? `?next=${encodeURIComponent(next)}` : "";

    return (
        <form action={formAction} className="space-y-4" data-testid={`${mode}-form`}>
            <input type="hidden" name="next" value={next ?? ""} />

            {isRegister && (
                <div>
                    <label htmlFor="displayName" className="mb-1 block text-sm font-medium">Display name</label>
                    <input id="displayName" name="displayName" maxLength={40} placeholder="e.g. John Doe" defaultValue={state?.displayName} className={input} />
                </div>
            )}

            <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label>
                <input id="email" name="email" type="email" required autoComplete="email"  defaultValue={state?.email} className={input} />
            </div>

            <div>
                <label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    className={input}
                />
                {isRegister && (
                    <p className="mt-1 text-xs text-muted">
                        At least 8 characters, with upper- and lowercase letters, a number and a symbol.
                    </p>
                )}
            </div>
            <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                options={{ theme: "light", size: "flexible" }}
            />
            {state?.error && (
                <p role="alert" data-testid="auth-error" className="rounded-xl bg-terracotta/10 px-4 py-3 text-sm text-terracotta-dark">
                    {state.error}
                </p>
            )}

            <button
                type="submit"
                disabled={pending}
                className="w-full rounded-full bg-terracotta px-6 py-3 font-medium text-paper transition-colors hover:bg-terracotta-dark disabled:opacity-60"
            >
                {pending ? "Please wait…" : isRegister ? "Create account" : "Log in"}
            </button>

            <p className="text-center text-sm text-muted">
                {isRegister ? "Already have an account? " : "New here? "}
                <Link href={`/${isRegister ? "login" : "register"}${nextQuery}`} className="font-medium text-terracotta hover:underline">
                    {isRegister ? "Log in" : "Create an account"}
                </Link>
            </p>
        </form>
    );
}