export default function BrandLogo({ compact = false }) {
    return (
        <div className="flex items-center gap-2.5">
            <img
                src="/logo.webp"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 shrink-0 object-contain"
            />
            {!compact && (
                <span className="text-xl font-semibold tracking-tight text-foreground">
                    thinkboard
                </span>
            )}
        </div>
    );
}