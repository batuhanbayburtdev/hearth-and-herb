import Image from "next/image";
import { listImages } from "../lib/r2";
import { SITE_NAME } from "../data/site";

export const metadata = { title: `Gallery | ${SITE_NAME}` };

const kb = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

export default async function GalleryPage() {
    const images = await listImages();

    return (
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <header className="mb-8">
                <p className="text-sm font-semibold uppercase tracking-widest text-terracotta">From the cloud</p>
                <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">Photo Gallery</h1>
                <p className="mt-3 max-w-2xl text-muted">
                    Every photo below is listed live from the Cloudflare R2 bucket <code>recipe-book</code> with the
                    S3 <code>ListObjectsV2</code> API and loaded from its public URL.
                </p>
            </header>

            <p data-testid="gallery-count" className="mb-6 text-sm text-muted">
                {images.length} images in the bucket
            </p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {images.map((img) => (
                    <figure key={img.key} data-testid="gallery-item" className="overflow-hidden rounded-2xl border border-line bg-paper">
                        <div className="relative aspect-square">
                            <Image src={img.url} alt={img.key} fill sizes="(max-width: 640px) 50vw, 33vw" className="object-cover" />
                        </div>
                        <figcaption className="flex items-center justify-between px-3 py-2 text-xs text-muted">
                            <code>{img.key}</code>
                            <span>{kb(img.size)}</span>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </main>
    );
}