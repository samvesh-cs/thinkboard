import {
    ArrowUpRight,
    Plus,
    Star,
    Search,
    Trash2,
    FileText,
    RotateCcw,
} from "lucide-react";
import { Link } from "react-router";

const previewNotes = [
    {
        title: "Ideas for the weekend",
        content: "A little room to think, a long walk, and the bookstore on 5th...",
        date: "Today",
        favourite: true,
    },
    {
        title: "Things worth remembering",
        content: "Keep the first version simple. Make the useful thing feel effortless.",
        date: "Yesterday",
        favourite: false,
    },
    {
        title: "Reading list",
        content: "The creative act · Ways of seeing · A room of one's own",
        date: "Oct 18",
        favourite: true,
    },
    {
        title: "A note to myself",
        content: "Good ideas show up when you give them somewhere to land.",
        date: "Oct 16",
        favourite: false,
    },
];

function BrandLogo({ compact = false }) {
    return (
        <div className="flex items-center gap-2.5">
            <img
                src="/logo.webp"
                alt=""
                aria-hidden="true"
                className="h-9 w-9 shrink-0 object-contain"
            />
            {!compact && (
                <span className="text-base font-semibold tracking-tight text-foreground">
                    thinkboard
                </span>
            )}
        </div>
    );
}

function DashboardPreview() {
    return (
        <div className="relative mx-auto w-full max-w-5xl">
            <div className="absolute -inset-2 border border-border/70 sm:-inset-4" />

            <div className="relative overflow-hidden border border-border bg-background shadow-2xl shadow-black/20">
                <div className="flex h-9 items-center gap-2 border-b border-border bg-sidebar px-3 sm:h-11 sm:px-4">
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />
                    <span className="h-2 w-2 rounded-full bg-border" />

                    <span className="ml-2 text-xs text-muted-foreground sm:ml-3">
                        thinkboard
                    </span>
                </div>

                <div className="grid min-h-72.5 grid-cols-1 sm:min-h-95 sm:grid-cols-[155px_minmax(0,1fr)] md:grid-cols-[190px_minmax(0,1fr)]">
                    <aside className="hidden border-r border-border bg-sidebar p-4 sm:block">
                        <BrandLogo />

                        <nav
                            aria-label="Dashboard preview navigation"
                            className="mt-8 space-y-1 text-sm"
                        >
                            <div className="flex items-center gap-2 border border-border bg-card px-3 py-2.5 text-foreground">
                                <FileText size={14} />
                                <span>All notes</span>
                            </div>

                            <div className="flex items-center gap-2 px-3 py-2.5 text-muted-foreground">
                                <Star size={14} />
                                <span>Favourites</span>
                            </div>

                            <div className="flex items-center gap-2 px-3 py-2.5 text-muted-foreground">
                                <Trash2 size={14} />
                                <span>Trash</span>
                            </div>
                        </nav>
                    </aside>

                    <main className="min-w-0 p-4 sm:p-5 md:p-7">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-lg font-semibold tracking-tight sm:text-2xl">
                                    All notes
                                </h3>

                                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                                    Your ideas, thoughts and plans.
                                </p>
                            </div>

                            <div className="flex shrink-0 items-center gap-1.5 bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground sm:text-sm">
                                <Plus size={14} />
                                New note
                            </div>
                        </div>

                        <div className="mt-5 flex h-10 items-center gap-2 border border-border bg-card px-3 text-sm text-muted-foreground sm:mt-6">
                            <Search size={14} />
                            <span>Search your notes...</span>
                        </div>

                        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {previewNotes.map((note) => (
                                <article
                                    key={note.title}
                                    className="min-w-0 border border-border bg-card p-3 transition-colors duration-200 sm:min-h-28 sm:p-4"
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <h4 className="truncate text-sm font-semibold sm:text-base">
                                            {note.title}
                                        </h4>

                                        <Star
                                            size={14}
                                            className={note.favourite
                                                ? "shrink-0 fill-primary text-primary"
                                                : "shrink-0 text-muted-foreground"}
                                        />
                                    </div>

                                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                                        {note.content}
                                    </p>

                                    <p className="mt-3 text-xs text-muted-foreground">
                                        {note.date}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

function FeatureCard({ number, title, description, icon: Icon, className = "" }) {
    return (
        <article
            className={`flex min-h-47.5 flex-col justify-between border border-border bg-card p-5 sm:p-6 ${className}`}
        >
            <div className="flex items-center justify-between">
                <span className="text-xs font-medium tabular-nums text-muted-foreground">
                    {number}
                </span>

                <div className="flex h-9 w-9 items-center justify-center border border-border text-muted-foreground">
                    <Icon size={16} strokeWidth={1.7} />
                </div>
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {title}
                </h3>

                <p className="mt-2 max-w-sm text-[15px] leading-7 text-muted-foreground sm:text-base">
                    {description}
                </p>
            </div>
        </article>
    );
}

function HowItWorks() {
    const steps = [
        {
            number: "01",
            title: "Capture",
            description: "Write down an idea as soon as it comes to mind.",
            icon: Plus,
        },
        {
            number: "02",
            title: "Organize",
            description: "Keep your notes together and favourite the important ones.",
            icon: FileText,
        },
        {
            number: "03",
            title: "Find it again",
            description: "Search your notes or restore something from Trash.",
            icon: Search,
        },
    ];

    return (
        <section className="border-y border-border">
            <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
                <div className="grid gap-4 md:grid-cols-[1fr_0.7fr] md:items-end">
                    <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                        From a passing thought
                        <span className="block text-muted-foreground">
                            to something worth keeping.
                        </span>
                    </h2>

                    <p className="max-w-sm text-[15px] leading-7 text-muted-foreground sm:text-base md:justify-self-end">
                        A simple place to write, organize and return to the things you don't want to forget.
                    </p>
                </div>

                <div className="mt-10 grid gap-0 border border-border sm:grid-cols-3">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <article
                                key={step.number}
                                className={`flex min-h-47.5 flex-col justify-between p-5 sm:p-6 
                                    ${index !== 0
                                        ? "border-t border-border sm:border-l sm:border-t-0"
                                        : ""}`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm tabular-nums text-muted-foreground">
                                        {step.number}
                                    </span>

                                    <Icon
                                        size={19}
                                        strokeWidth={1.6}
                                        className="text-primary"
                                    />
                                </div>

                                <div className="mt-8">
                                    <h3 className="text-lg font-semibold">
                                        {step.title}
                                    </h3>

                                    <p className="mt-2 text-[15px] leading-7 text-muted-foreground sm:text-base">
                                        {step.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default function LandingPage() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
            <header className="border-b border-border">
                <nav
                    aria-label="Main navigation"
                    className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8"
                >
                    <Link
                        to="/"
                        aria-label="Thinkboard home"
                        className="rounded-sm  focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                        <BrandLogo />
                    </Link>

                    <Link
                        to="/login"
                        className="group inline-flex min-h-11 items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                        Create your first note
                        <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                    </Link>
                </nav>
            </header>

            <main>
                <section className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
                    <div className="max-w-3xl">
                        <h1 className="text-[clamp(2.7rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-[-0.055em]">
                            A simple place to
                            <br className="hidden sm:block" />
                            write down your thoughts.
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                            Thinkboard helps you capture ideas, organize personal notes,
                            save favourites and find what you wrote whenever you need it.
                        </p>

                        <Link
                            to="/login"
                            className="group mt-7 inline-flex min-h-12 items-center gap-3 border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                        >
                            Start writing
                            <ArrowUpRight
                                size={17}
                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>

                    <div className="mt-14 sm:mt-20">
                        <DashboardPreview />
                    </div>
                </section>

                <HowItWorks />

                <section className="bg-sidebar">
                    <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
                        <div className="mb-9 max-w-2xl sm:mb-12">
                            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                                Everything you need.
                                <span className="block text-muted-foreground">
                                    Nothing you don't.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-lg text-[15px] leading-7 text-muted-foreground sm:text-base">
                                A focused set of tools to keep your thoughts in one place,
                                without getting in the way.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <FeatureCard
                                number="01"
                                title="Capture ideas"
                                description="Create a note with a title and content. Edit it whenever your thoughts change."
                                icon={Plus}
                            />

                            <FeatureCard
                                number="02"
                                title="Favourites"
                                description="Mark important notes and make them easier to return to."
                                icon={Star}
                                className="lg:col-span-2"
                            />

                            <FeatureCard
                                number="03"
                                title="Search your notes"
                                description="Find a note using its title or content instead of browsing through everything."
                                icon={Search}
                                className="lg:col-span-2"
                            />

                            <FeatureCard
                                number="04"
                                title="Trash and restore"
                                description="Deleted notes stay in Trash for seven days, so you can restore them."
                                icon={RotateCcw}
                            />
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
                    <div className="grid border border-border bg-card md:grid-cols-[1fr_auto] md:items-center">
                        <div className="p-6 sm:p-10">
                            <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                                Give your next idea
                                <span className="block text-muted-foreground">
                                    somewhere to land.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted-foreground sm:text-base">
                                Open your own space and start keeping the thoughts that matter.
                            </p>
                        </div>

                        <div className="border-t border-border p-6 md:border-l md:border-t-0 sm:p-10">
                            <Link
                                to="/login"
                                className="group flex min-h-12 w-full items-center justify-center gap-3 border border-primary bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-background hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary md:w-auto"
                            >
                                Create your first note
                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="border-t border-border">
                <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-5 sm:px-8 sm:py-6">
                    <Link to="/" aria-label="Thinkboard home" className="w-fit shrink-0">
                        <BrandLogo />
                    </Link>
                    <p className="text-xs text-muted-foreground sm:text-sm">
                        © {new Date().getFullYear()} Thinkboard
                    </p>
                </div>
            </footer>


        </div>
    );
}
