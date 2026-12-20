import { ArrowRight, FileText, Star, Search, Trash2 } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-[#171717] text-white">

            {/* Navbar */}
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">

                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#3ECF8E]" />
                    <span className="text-2xl font-semibold tracking-tight">
                        Thinkboard
                    </span>
                </div>

                <div className="hidden items-center gap-8 text-sm text-neutral-400 md:flex">
                    <a href="#features" className="transition hover:text-white">
                        Features
                    </a>
                    <a href="#about" className="transition hover:text-white">
                        About
                    </a>
                </div>

                <div className="flex items-center gap-5">
                    <a
                        href="/login"
                        className="hidden text-sm text-neutral-300 transition hover:text-white sm:block"
                    >
                        Login
                    </a>

                    <a
                        href="/login"
                        className="flex items-center gap-2 rounded-full bg-[#3ECF8E] px-5 py-3 text-sm font-semibold text-[#171717] transition hover:bg-[#32b97d]"
                    >
                        Get started
                        <ArrowRight size={17} />
                    </a>
                </div>

            </nav>

            {/* Hero */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">

                <div>
                    <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                        Make space for your{" "}
                        <span className="text-[#3ECF8E]">
                            thoughts.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">
                        Capture ideas. Organize your mind.
                        Focus on what matters.
                    </p>

                    <div className="mt-9 flex items-center gap-4">

                        <a
                            href="/login"
                            className="flex items-center gap-2 rounded-full bg-[#3ECF8E] px-7 py-4 font-semibold text-[#171717] transition hover:bg-[#32b97d]"
                        >
                            Get started
                            <ArrowRight size={19} />
                        </a>

                        <a
                            href="/login"
                            className="rounded-full border border-neutral-600 px-7 py-4 font-medium transition hover:border-white"
                        >
                            Login
                        </a>

                    </div>
                </div>

                {/* Product Preview */}
                <div className="rounded-2xl border border-neutral-700 bg-[#202020] p-4 shadow-2xl">

                    <div className="mb-5 flex items-center justify-between">
                        <div className="flex gap-2">
                            <span className="h-3 w-3 rounded-full bg-red-500" />
                            <span className="h-3 w-3 rounded-full bg-yellow-500" />
                            <span className="h-3 w-3 rounded-full bg-green-500" />
                        </div>

                        <span className="text-sm text-neutral-400">
                            Thinkboard
                        </span>
                    </div>

                    <div className="flex gap-4">

                        <aside className="hidden w-32 shrink-0 space-y-5 border-r border-neutral-700 pr-3 sm:block">
                            <p className="text-sm font-medium text-[#3ECF8E]">
                                All Notes
                            </p>
                            <p className="text-sm text-neutral-400">
                                Favourites
                            </p>
                            <p className="text-sm text-neutral-400">
                                Trash
                            </p>
                        </aside>

                        <div className="min-w-0 flex-1">

                            <div className="mb-5 flex items-center justify-between gap-2">
                                <p className="font-semibold">All Notes</p>
                                <span className="rounded-lg bg-[#3ECF8E] px-3 py-2 text-xs font-semibold text-[#171717]">
                                    + New Note
                                </span>
                            </div>

                            <div className="grid grid-cols-2 gap-3">

                                {[
                                    ["Project Ideas", "Build something amazing..."],
                                    ["Travel Plans", "Explore new places..."],
                                    ["Learning Goals", "Keep learning and growing..."],
                                    ["Daily Notes", "Write down your thoughts..."],
                                ].map(([title, content]) => (
                                    <div
                                        key={title}
                                        className="min-h-32 rounded-xl border border-neutral-700 bg-[#292929] p-4"
                                    >
                                        <p className="mb-3 text-sm font-semibold">
                                            {title}
                                        </p>
                                        <p className="text-xs leading-relaxed text-neutral-400">
                                            {content}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>
                </div>

            </section>

            {/* Features */}
            <section
                id="features"
                className="bg-[#f5f5f5] px-6 py-16 text-[#171717]"
            >
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {[
                        {
                            title: "Notes",
                            description: "Capture your ideas with ease.",
                            Icon: FileText,
                        },
                        {
                            title: "Favourites",
                            description: "Save what matters most.",
                            Icon: Star,
                        },
                        {
                            title: "Search",
                            description: "Find your notes instantly.",
                            Icon: Search,
                        },
                        {
                            title: "Trash",
                            description: "Keep your workspace tidy.",
                            Icon: Trash2,
                        },
                    ].map(({ title, description, Icon }) => (
                        <div
                            key={title}
                            className="flex items-center gap-5 rounded-xl border border-neutral-200 bg-white p-6"
                        >
                            <Icon
                                size={34}
                                className="shrink-0 text-[#229c68]"
                            />

                            <div>
                                <h3 className="font-semibold">{title}</h3>
                                <p className="mt-1 text-sm text-neutral-500">
                                    {description}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </section>

            {/* About */}
            <section
                id="about"
                className="bg-white px-6 py-24 text-[#171717]"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

                    <div className="rounded-2xl bg-[#202020] p-8 text-white">
                        <p className="text-sm font-semibold text-[#3ECF8E]">
                            THINK CLEARLY
                        </p>

                        <h2 className="mt-4 text-3xl font-bold">
                            Your notes. Your space.
                        </h2>

                        <p className="mt-4 leading-relaxed text-neutral-400">
                            Keep your ideas organized and everything
                            important within reach.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold tracking-tight">
                            A calmer space for your ideas.
                        </h2>

                        <p className="mt-5 leading-relaxed text-neutral-500">
                            Keep your thoughts organized, quickly find
                            what you need, and never lose an important
                            thought again.
                        </p>
                    </div>

                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-white px-6 pb-10">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-2xl bg-[#171717] p-10 text-white sm:flex-row">

                    <div>
                        <h2 className="text-2xl font-bold">
                            Ready to get started?
                        </h2>
                        <p className="mt-2 text-sm text-neutral-400">
                            Join Thinkboard and take control of your thoughts.
                        </p>
                    </div>

                    <a
                        href="/login"
                        className="flex items-center gap-2 rounded-full bg-[#3ECF8E] px-6 py-3 font-semibold text-[#171717] transition hover:bg-[#32b97d]"
                    >
                        Get started
                        <ArrowRight size={18} />
                    </a>

                </div>
            </section>

        </div>
    );
}
