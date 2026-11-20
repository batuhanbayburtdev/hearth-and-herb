import Link from "next/link";
import { getProfile } from "../lib/auth";
import { getComments, MAX_COMMENT_LENGTH } from "../lib/comments";
import { deleteComment } from "../comments/actions";
import CommentForm from "./CommentForm";

const fmt = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Europe/Paris" });

export default async function CommentsSection({ recipeId }: { recipeId: number }) {
    const [profile, comments] = await Promise.all([getProfile(), getComments(recipeId)]);
    const next = encodeURIComponent(`/recipes/${recipeId}`);

    return (
        <section id="comments" data-testid="comments-section" className="mt-16">
            <h2 className="mb-6 font-serif text-3xl font-bold">
                Comments <span className="text-xl text-muted">({comments.length})</span>
            </h2>

            {profile ? (
                <CommentForm recipeId={recipeId} maxLength={MAX_COMMENT_LENGTH} displayName={profile.displayName} />
            ) : (
                <div data-testid="login-prompt" className="rounded-3xl border border-dashed border-line bg-paper px-6 py-8 text-center">
                    <p className="text-muted">Log in to share your thoughts on this recipe.</p>
                    <div className="mt-4 flex justify-center gap-3">
                        <Link href={`/login?next=${next}`} className="rounded-full bg-terracotta px-5 py-2 text-sm font-medium text-paper hover:bg-terracotta-dark">
                            Log in
                        </Link>
                        <Link href={`/register?next=${next}`} className="rounded-full border border-ink/20 px-5 py-2 text-sm font-medium hover:border-terracotta hover:text-terracotta">
                            Sign up
                        </Link>
                    </div>
                </div>
            )}

            {comments.length === 0 ? (
                <p data-testid="no-comments" className="mt-6 text-muted">No comments yet. Be the first!</p>
            ) : (
                <ul className="mt-6 space-y-4">
                    {comments.map((c) => {
                        const mine = profile?.user.id === c.userId;
                        return (
                            <li key={c.id} data-testid="comment" className="rounded-2xl border border-line bg-paper p-5">
                                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-olive/15 font-serif font-bold text-olive">
                    {c.author.charAt(0).toUpperCase()}
                  </span>
                                    <div className="min-w-0 flex-1">
                                        <p data-testid="comment-author" className="font-medium">
                                            {c.author}
                                            {mine && <span className="ml-2 rounded-full bg-terracotta/10 px-2 py-0.5 text-xs text-terracotta">You</span>}
                                        </p>
                                        <time data-testid="comment-date" dateTime={c.createdAt} className="text-xs text-muted">
                                            {fmt.format(new Date(c.createdAt))}
                                        </time>
                                    </div>
                                    {mine && (
                                        <form action={deleteComment}>
                                            <input type="hidden" name="commentId" value={c.id} />
                                            <input type="hidden" name="recipeId" value={recipeId} />
                                            <button className="text-xs font-medium text-muted hover:text-terracotta">Delete</button>
                                        </form>
                                    )}
                                </div>
                                <p data-testid="comment-body" className="mt-3 whitespace-pre-line leading-relaxed">{c.body}</p>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
}