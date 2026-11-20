// Security check for the comments table, talking to Supabase DIRECTLY (bypassing the app).
// Run: node --env-file=.env.local tests/security/rls-check.mjs   (with TEST_EMAIL / TEST_PASSWORD set)
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const email = process.env.TEST_EMAIL;
const password = process.env.TEST_PASSWORD;

if (!url || !key || !email || !password) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_* (from .env.local) or TEST_EMAIL / TEST_PASSWORD");
    process.exit(1);
}

const fresh = () => createClient(url, key, { auth: { persistSession: false } });
let failures = 0;
const check = (name, passed, detail = "") => {
    console.log(`${passed ? "PASS" : "FAIL"}  ${name}${detail ? `   (${detail})` : ""}`);
    if (!passed) failures++;
};

// --- As an anonymous visitor -------------------------------------------------
const anon = fresh();

const read = await anon.from("comments").select("id, user_id, recipe_id");
check("Visitors can read comments without logging in", !read.error, read.error?.message ?? `${read.data.length} comments visible`);

const anonInsert = await anon.from("comments").insert({ recipe_id: 1, body: "anonymous spam" });
check("Visitors cannot add comments", !!anonInsert.error, anonInsert.error?.message);

// --- As a logged-in user -----------------------------------------------------
const user = fresh();
const { data: login, error: loginError } = await user.auth.signInWithPassword({ email, password });
if (loginError) {
    console.error("Login failed:", loginError.message);
    process.exit(1);
}
const myId = login.user.id;
console.log(`\nLogged in as ${email}\n`);

const othersComment = (read.data ?? []).find((c) => c.user_id !== myId);
if (!othersComment) {
    console.log("SKIP  impersonation tests: post a comment with a second account first");
} else {
    const fake = await user.from("comments").insert({
        recipe_id: othersComment.recipe_id,
        body: "posted on behalf of someone else",
        user_id: othersComment.user_id,
    });
    check("Cannot post a comment on behalf of another user", !!fake.error, fake.error?.message);

    const del = await user.from("comments").delete().eq("id", othersComment.id).select("id");
    check("Cannot delete another user's comment", !del.error && del.data.length === 0,
        del.error?.message ?? `${del.data.length} rows deleted`);
}

const own = await user.from("comments")
    .insert({ recipe_id: 1, body: "[security test] temporary comment" })
    .select("id, user_id")
    .single();
check("Logged-in user can post as themselves (author set by the database)",
    !own.error && own.data.user_id === myId, own.error?.message ?? "user_id = own account");

if (own.data) {
    const cleanup = await user.from("comments").delete().eq("id", own.data.id).select("id");
    check("User can delete their own comment", !cleanup.error && cleanup.data.length === 1, cleanup.error?.message);
}

const tooLong = await user.from("comments").insert({ recipe_id: 1, body: "x".repeat(501) });
check("Database rejects comments over 500 characters", !!tooLong.error, tooLong.error?.message);

const blank = await user.from("comments").insert({ recipe_id: 1, body: "     " });
check("Database rejects blank comments", !!blank.error, blank.error?.message);

await user.auth.signOut();
console.log(`\n${failures === 0 ? "All security checks passed" : `${failures} check(s) FAILED`}`);
process.exit(failures ? 1 : 0);