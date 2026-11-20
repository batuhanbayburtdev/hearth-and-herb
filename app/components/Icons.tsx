type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ClockIcon = ({ className = "h-4 w-4" }: P) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
);

export const UsersIcon = ({ className = "h-4 w-4" }: P) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 20v-1a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v1M17 4a3 3 0 0 1 0 6M21 20v-1a5 5 0 0 0-3-4.6" />
    </svg>
);

export const SearchIcon = ({ className = "h-5 w-5" }: P) => (
    <svg viewBox="0 0 24 24" className={className} {...base}>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
    </svg>
);