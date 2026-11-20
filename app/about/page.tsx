import Link from "next/link";

const features = [
    { title: "Category filter", text: "Narrow the collection to breakfast, mains, soups, salads or desserts. Filters live in the URL, so they can be shared." },
    { title: "Ingredient checklist", text: "Tick ingredients off as you gather them, with a live progress counter." },
    { title: "Step-by-step method", text: "Numbered instructions laid out for easy reading while cooking." },
    { title: "Responsive design", text: "Works on phones, tablets and desktops, with a collapsible mobile menu." },
];

const stack = ["Next.js 16 (App Router)", "React", "TypeScript", "Tailwind CSS v4", "next/image", "next/font"];

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
            <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">About</p>
            <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">A cookbook for the screen</h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
                Hearth &amp; Herb is a single-page application that collects simple, reliable recipes in one place.
                Browse the collection, filter by category, and open any dish to see its ingredients, timings and method.
            </p>

            <h2 className="mt-14 font-serif text-2xl font-bold">Features</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {features.map((f) => (
                    <div key={f.title} className="rounded-2xl border border-line bg-paper p-6">
                        <h3 className="font-serif text-lg font-bold text-terracotta">{f.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
                    </div>
                ))}
            </div>

            <h2 className="mt-14 font-serif text-2xl font-bold">Built with</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
                {stack.map((s) => (
                    <li key={s} className="rounded-full bg-olive/15 px-4 py-2 text-sm font-medium text-olive">{s}</li>
                ))}
            </ul>

            <Link href="/recipes" className="mt-14 inline-block rounded-full bg-terracotta px-6 py-3 font-medium text-paper hover:bg-terracotta-dark">
                Browse recipes →
            </Link>
        </main>
    );
}