"use client";

import { useActionState, useState } from "react";
import { addComment, type CommentState } from "../comments/actions";

type Props = { recipeId: number; maxLength: number; displayName: string };

export default function CommentForm({ recipeId, maxLength, displayName }: Props) {
    const [state, formAction, pending] = useActionState<CommentState, FormData>(addComment, undefined);
    const [body, setBody] = useState("");

    // Clear the textarea after a successful post (keeps the text if there was an error)
    const [lastState, setLastState] = useState(state);
    if (state !== lastState) {
        setLastState(state);
        if (state?.ok) setBody("");
    }

    return (
        <form action={formAction} data-testid="comment-form" className="rounded-3xl border border-line bg-paper p-5">
            <input type="hidden" name="recipeId" value={recipeId} />

            <label htmlFor="comment-body" className="mb-2 block text-sm text-muted">
                Commenting as <strong className="text-ink">{displayName}</strong>
            </label>
            <textarea
                id="comment-body"
                name="body"
                required
                rows={3}
                maxLength={maxLength}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Share a tip, a variation or how it turned out…"
                className="w-full resize-y rounded-xl border border-line bg-cream px-4 py-3 text-ink focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/20"
            />

            <div className="mt-3 flex items-center justify-between gap-4">
                <span className="text-xs text-muted">{body.length}/{maxLength}</span>
                <button
                    type="submit"
                    disabled={pending}
                    data-testid="comment-submit"
                    className="rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-paper hover:bg-terracotta-dark disabled:opacity-60"
                >
                    {pending ? "Posting…" : "Post comment"}
                </button>
            </div>

            {state?.error && (
                <p role="alert" data-testid="comment-error" className="mt-3 rounded-xl bg-terracotta/10 px-4 py-2 text-sm text-terracotta-dark">
                    {state.error}
                </p>
            )}
        </form>
    );
}