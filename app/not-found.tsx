import Link from "next/link";

export default function NotFound() {
    return (
        <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
            <p className="font-serif text-7xl font-bold text-terracotta">404</p>
            <h1 className="mt-4 font-serif text-3xl font-bold">This dish isn&apos;t on the menu</h1>
            <p className="mt-3 text-muted">The page or recipe you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/recipes" className="mt-8 rounded-full bg-terracotta px-6 py-3 font-medium text-paper hover:bg-terracotta-dark">
                Browse recipes
            </Link>
        </main>
    );
}