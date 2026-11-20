"use client";

import { Recipe } from "../data/recipes";
import { MAX_QUERY_LENGTH, MIN_QUERY_LENGTH, searchRecipes } from "../lib/search";
import RecipeGrid from "./RecipeGrid";
import { SearchIcon } from "./Icons";
import { useState, useSyncExternalStore } from "react";

export default function RecipeBrowser({ recipes }: { recipes: Recipe[] }) {
    const [query, setQuery] = useState("");
    const hydrated = useSyncExternalStore(() => () => {}, () => true, () => false);
    const results = searchRecipes(recipes, query);
    const trimmed = query.trim();
    const isActive = trimmed.length >= MIN_QUERY_LENGTH;
    const tooShort = trimmed.length > 0 && !isActive;

    return (
        <>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-4">
                <label htmlFor="recipe-search" className="sr-only">Search recipes</label>
                <div className="relative max-w-xl">
                    <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                    <input
                        data-ready={hydrated ? "true" : "false"}
                        id="recipe-search"
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        maxLength={MAX_QUERY_LENGTH}
                        placeholder="Search by name, ingredient or category…"
                        autoComplete="off"
                        className="w-full rounded-full border border-line bg-paper py-3 pl-12 pr-12 text-ink placeholder:text-muted/70 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                    />
                    {query && (
                        <button
                            type="button"
                            data-testid="clear-search"
                            onClick={() => setQuery("")}
                            aria-label="Clear search"
                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-muted hover:bg-line hover:text-ink"
                        >
                            ✕
                        </button>
                    )}
                </div>
                {tooShort && (
                    <p data-testid="search-hint" className="mt-2 text-sm text-muted">
                        Type at least {MIN_QUERY_LENGTH} characters to search.
                    </p>
                )}
            </form>

            <p data-testid="results-count" className="mb-6 text-sm text-muted">
                {results.length} {results.length === 1 ? "recipe" : "recipes"}
                {isActive && <> matching &ldquo;{trimmed}&rdquo;</>}
            </p>

            {results.length === 0 ? (
                <div data-testid="no-results" className="rounded-3xl border border-dashed border-line bg-paper py-16 text-center">
                    <p className="font-serif text-2xl font-bold">No recipes found</p>
                    <p className="mt-2 text-muted">Try another name or ingredient.</p>
                    <button onClick={() => setQuery("")} className="mt-6 rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-paper hover:bg-terracotta-dark">
                        Clear search
                    </button>
                </div>
            ) : (
                <RecipeGrid recipes={results} />
            )}
        </>
    );
}