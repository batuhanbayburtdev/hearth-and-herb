"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
    return (
        <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
            <h1 className="font-serif text-3xl font-bold">Couldn&apos;t load the recipes</h1>
            <p className="mt-3 text-muted">The recipe storage (Cloudflare R2) could not be reached. Please try again.</p>
            <button onClick={reset} className="mt-8 rounded-full bg-terracotta px-6 py-3 font-medium text-paper hover:bg-terracotta-dark">
                Try again
            </button>
        </main>
    );
}