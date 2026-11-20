"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut } from "../auth/actions";

const links = [
    { href: "/", label: "Home" },
    { href: "/recipes", label: "Recipes" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
];

type Props = { user: { displayName: string } | null };

export default function Navbar({ user }: Props) {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
    const linkClass = (href: string) =>
        `text-sm font-medium uppercase tracking-wider transition-colors ${
            isActive(href) ? "text-terracotta" : "text-muted hover:text-ink"
        }`;

    return (
        <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                <Link href="/" className="font-serif text-2xl font-bold text-ink">
                    Hearth <span className="text-terracotta">&amp;</span> Herb
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    <ul className="flex gap-8">
                        {links.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} className={linkClass(l.href)}>{l.label}</Link>
                            </li>
                        ))}
                    </ul>

                    <span className="h-5 w-px bg-line" />

                    {user ? (
                        <div className="flex items-center gap-4">
                            <Link href="/account" data-testid="nav-user" className="flex items-center gap-2 text-sm font-medium text-ink hover:text-terracotta">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta font-serif font-bold text-paper">
                  {user.displayName.charAt(0).toUpperCase()}
                </span>
                                {user.displayName}
                            </Link>
                            <form action={signOut}>
                                <button className="text-sm font-medium text-muted hover:text-terracotta">Log out</button>
                            </form>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link href="/login" className={linkClass("/login")}>Log in</Link>
                            <Link href="/register" className="rounded-full bg-terracotta px-4 py-2 text-sm font-medium text-paper hover:bg-terracotta-dark">
                                Sign up
                            </Link>
                        </div>
                    )}
                </div>

                <button
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                    className="rounded-lg p-2 text-ink hover:bg-line md:hidden"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                    </svg>
                </button>
            </nav>

            {open && (
                <ul className="border-t border-line bg-paper px-4 py-2 md:hidden">
                    {links.map((l) => (
                        <li key={l.href}>
                            <Link href={l.href} onClick={() => setOpen(false)} className={`block py-3 ${linkClass(l.href)}`}>
                                {l.label}
                            </Link>
                        </li>
                    ))}
                    <li className="mt-2 border-t border-line pt-2">
                        {user ? (
                            <div className="flex items-center justify-between py-3">
                                <Link href="/account" onClick={() => setOpen(false)} className="text-sm font-medium text-ink">
                                    {user.displayName}
                                </Link>
                                <form action={signOut}>
                                    <button className="text-sm font-medium text-terracotta">Log out</button>
                                </form>
                            </div>
                        ) : (
                            <div className="flex gap-3 py-3">
                                <Link href="/login" onClick={() => setOpen(false)} className={linkClass("/login")}>Log in</Link>
                                <Link href="/register" onClick={() => setOpen(false)} className="text-sm font-medium uppercase tracking-wider text-terracotta">
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </li>
                </ul>
            )}
        </header>
    );
}