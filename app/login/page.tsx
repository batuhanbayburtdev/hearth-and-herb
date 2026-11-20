import { redirect } from "next/navigation";
import AuthForm from "../components/AuthForm";
import { signIn } from "../auth/actions";
import { getUser } from "../lib/auth";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function LoginPage({ searchParams }: Props) {
    if (await getUser()) redirect("/account");
    const { next } = await searchParams;

    return (
        <main className="mx-auto max-w-md px-4 py-16">
            <div className="rounded-3xl border border-line bg-paper p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">Welcome back</p>
                <h1 className="mb-6 mt-2 font-serif text-3xl font-bold">Log in</h1>
                <AuthForm mode="login" action={signIn} next={next} />
            </div>
        </main>
    );
}