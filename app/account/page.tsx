import { redirect } from "next/navigation";
import { getProfile } from "../lib/auth";
import { createClient } from "../lib/supabase/server";
import { signOut } from "../auth/actions";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" });

export default async function AccountPage() {
    const profile = await getProfile();
    if (!profile) redirect("/login?next=/account");

    const { user, displayName } = profile;
    const supabase = await createClient();
    const { count } = await supabase
        .from("comments")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id);

    const rows: [string, string][] = [
        ["Display name", displayName],
        ["Email", user.email ?? "—"],
        ["Member since", fmt.format(new Date(profile.memberSince))],
        ["Last sign-in", user.last_sign_in_at ? fmt.format(new Date(user.last_sign_in_at)) : "—"],
        ["Comments posted", String(count ?? 0)],
        ["User ID", user.id],
    ];

    return (
        <main className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">Your account</p>
            <div className="mt-3 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-terracotta font-serif text-2xl font-bold text-paper">
          {displayName.charAt(0).toUpperCase()}
        </span>
                <h1 data-testid="account-name" className="font-serif text-4xl font-bold">{displayName}</h1>
            </div>

            <dl className="mt-8 divide-y divide-line rounded-3xl border border-line bg-paper">
                {rows.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-1 gap-1 px-6 py-4 sm:grid-cols-3">
                        <dt className="text-sm font-medium text-muted">{label}</dt>
                        <dd className="break-all sm:col-span-2">{value}</dd>
                    </div>
                ))}
            </dl>

            <form action={signOut} className="mt-8">
                <button className="rounded-full border border-ink/20 px-6 py-3 font-medium hover:border-terracotta hover:text-terracotta">
                    Log out
                </button>
            </form>
        </main>
    );
}