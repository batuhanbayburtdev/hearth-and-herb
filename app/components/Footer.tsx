export default function Footer() {
    return (
        <footer className="mt-16 border-t border-line bg-paper">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted sm:flex-row sm:px-6">
                <p className="font-serif text-base text-ink">
                    Hearth <span className="text-terracotta">&amp;</span> Herb
                </p>
                <p>© {new Date().getFullYear()} Recipe Book · Built with Next.js</p>
            </div>
        </footer>
    );
}