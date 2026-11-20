"use client";

import { useState } from "react";

export default function IngredientChecklist({ items }: { items: string[] }) {
    const [checked, setChecked] = useState<Set<number>>(new Set());

    const toggle = (i: number) =>
        setChecked((prev) => {
            const next = new Set(prev);
            if (next.has(i)) next.delete(i);
            else next.add(i);
            return next;
        });

    return (
        <div>
            <div className="mb-4 flex items-baseline justify-between">
                <h2 className="font-serif text-2xl font-bold">Ingredients</h2>
                <span className="text-sm text-muted">
          {checked.size}/{items.length} ready
        </span>
            </div>

            <ul className="space-y-1">
                {items.map((item, i) => {
                    const done = checked.has(i);
                    return (
                        <li key={i}>
                            <label className="flex cursor-pointer items-start gap-3 rounded-lg p-2 transition-colors hover:bg-cream">
                                <input
                                    type="checkbox"
                                    checked={done}
                                    onChange={() => toggle(i)}
                                    className="mt-1 h-4 w-4 shrink-0 accent-terracotta"
                                />
                                <span className={done ? "text-muted line-through" : ""}>{item}</span>
                            </label>
                        </li>
                    );
                })}
            </ul>

            {checked.size > 0 && (
                <button onClick={() => setChecked(new Set())} className="mt-3 text-sm font-medium text-terracotta hover:underline">
                    Reset list
                </button>
            )}
        </div>
    );
}