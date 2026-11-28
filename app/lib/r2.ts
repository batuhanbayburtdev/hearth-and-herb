import { ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";

function env(name: string): string {
    const value = process.env[name];
    if (!value) throw new Error(`Missing environment variable ${name} (see .env.example)`);
    return value;
}

const s3 = new S3Client({
    region: "auto", // R2 ignores regions but the SDK requires one
    endpoint: env("R2_ENDPOINT"),
    credentials: {
        accessKeyId: env("R2_ACCESS_KEY_ID"),
        secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    },
});

const BUCKET = env("R2_BUCKET");
const PUBLIC_URL = env("R2_PUBLIC_URL").replace(/\/$/, "");

/** Turns an object key like "images/1.jpg" into its public r2.dev URL */
export const publicUrl = (key: string) => `${PUBLIC_URL}/${key}`;

/** Lists every image object stored under images/ in the bucket */
export async function listImages() {
    const res = await s3.send(new ListObjectsV2Command({ Bucket: BUCKET, Prefix: "images/" }));
    return (res.Contents ?? [])
        .filter((o) => o.Key && !o.Key.endsWith("/"))
        .map((o) => ({ key: o.Key!, url: publicUrl(o.Key!), size: o.Size ?? 0, lastModified: o.LastModified }));
}