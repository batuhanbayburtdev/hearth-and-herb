import { redirect } from "next/navigation";
import AuthForm from "../components/AuthForm";
import { signUp } from "../auth/actions";
import { getUser } from "../lib/auth";

type Props = { searchParams: Promise<{ next?: string }> };

export default async function RegisterPage({ searchParams }: Props) {
    if (await getUser()) redirect("/account");
    const { next } = await searchParams;

    return (
        <main className="mx-auto max-w-md px-4 py-16">
            <div className="rounded-3xl border border-line bg-paper p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">Join the kitchen</p>
                <h1 className="mb-6 mt-2 font-serif text-3xl font-bold">Create an account</h1>
                <AuthForm mode="register" action={signUp} next={next} />
            </div>
        </main>
    );
}