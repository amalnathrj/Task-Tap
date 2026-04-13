const steps = [
    {
        title: "Request",
        description:
            "Instantly describe your project requirements via our smart diagnostic portal.",
        highlighted: false,
        icon: (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M4 7h11" />
                <path d="M4 12h8" />
                <path d="M4 17h6" />
                <path d="m14 18 5-5" />
                <path d="m17 10 3 3" />
                <path d="m12.5 19.5-1 3 3-1 7.2-7.2a1.4 1.4 0 0 0 0-2l-1-1a1.4 1.4 0 0 0-2 0Z" />
            </svg>
        ),
    },
    {
        title: "Match",
        description:
            "Our algorithm identifies and pairs you with the highest-rated expert for your specific needs.",
        highlighted: true,
        icon: (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="m8 12 3 3" />
                <path d="m13 9 3 3" />
                <path d="m9.5 6.5 8 8" />
                <path d="m7.2 3.9 2.1-2.1a1.8 1.8 0 0 1 2.5 0l10.4 10.4a1.8 1.8 0 0 1 0 2.5l-2.1 2.1a1.8 1.8 0 0 1-2.5 0L7.2 6.4a1.8 1.8 0 0 1 0-2.5Z" />
                <path d="m1.8 9.3 2.1-2.1a1.8 1.8 0 0 1 2.5 0l10.4 10.4a1.8 1.8 0 0 1 0 2.5l-2.1 2.1a1.8 1.8 0 0 1-2.5 0L1.8 11.8a1.8 1.8 0 0 1 0-2.5Z" />
            </svg>
        ),
    },
    {
        title: "Verify",
        description:
            "Enjoy 100% satisfaction guarantee with direct support and easy digital payment.",
        highlighted: false,
        icon: (
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M12 3 5 6v6c0 5 3.4 8.4 7 9 3.6-.6 7-4 7-9V6l-7-3Z" />
                <path d="m9.5 12 1.7 1.7 3.3-3.3" />
            </svg>
        ),
    },
];

const stats = [
    {
        value: "4.9/5",
        label: "Client Rating",
        tone: "text-[#1f53ab]",
        featured: false,
    },
    {
        value: "100%",
        label: "Guarantee",
        tone: "text-white",
        featured: true,
    },
    {
        value: "20m",
        label: "Match Time",
        tone: "text-[#2f8736]",
        featured: false,
    },
    {
        value: "24/7",
        label: "Expert Care",
        tone: "text-[#2f8736]",
        featured: false,
    },
];

export default function Reviews() {
    return (
        <section className="bg-[#F8FAFC] px-3 py-14 sm:px-4 sm:py-16 lg:px-6 lg:py-30">
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-manrope text-2xl font-extrabold tracking-[-0.04em] text-[#22304a] sm:text-3xl lg:text-[2.45rem]">
                        Designed for simplicity.
                    </h2>
                    <p className="mt-3 text-xs leading-6 text-[#667a9b] sm:text-sm sm:leading-6">
                        Experience a seamless journey from the first click to the
                        finished task, managed entirely through our platform.
                    </p>
                </div>

                <div className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-3 md:gap-5">
                    {steps.map((step, index) => (
                        <div key={step.title} className="relative text-center">
                            {index < steps.length - 1 ? (
                                <div className="absolute left-[58%] right-[-42%] top-10 hidden border-t-2 border-dashed border-[#dbe6f3] md:block" />
                            ) : null}

                            <div
                                className={`mx-auto flex h-20 w-20 items-center justify-center rounded-[1.4rem] shadow-[0_18px_44px_-28px_rgba(31,42,68,0.28)] ${
                                    step.highlighted
                                        ? "bg-[#2f8736] text-white"
                                        : "bg-white text-[#23262d]"
                                }`}
                            >
                                {step.icon}
                            </div>

                            <h3 className="mt-5 font-manrope text-[1.45rem] font-bold tracking-[-0.03em] text-[#23262d] sm:text-[1.6rem]">
                                {step.title}
                            </h3>
                            <p className="mx-auto mt-3 max-w-[240px] text-xs leading-6 text-[#667a9b] sm:text-sm">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 grid items-center  gap-10 lg:mt-40 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
                    <div>
                        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#94a3b8] sm:text-xs">
                            <div className="flex text-[#f5b81f]">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <svg
                                            key={index}
                                        aria-hidden="true"
                                        viewBox="0 0 20 20"
                                        className="h-4 w-4 fill-current"
                                    >
                                        <path d="m10 1.8 2.4 4.8 5.3.8-3.8 3.7.9 5.2L10 13.8l-4.8 2.5.9-5.2-3.8-3.7 5.3-.8L10 1.8Z" />
                                    </svg>
                                ))}
                            </div>
                            <span>Trusted by 10K+ homeowners</span>
                        </div>

                        <h3 className="mt-6 max-w-xl font-manrope text-2xl font-extrabold leading-[0.95] tracking-[-0.05em] text-[#22304a] sm:text-4xl lg:text-[3rem]">
                            Luxury service for those who value their time.
                        </h3>

                        <div className="mt-8">
                            <span className="absolute text-7xl font-bold leading-none text-[#e8eef7] sm:text-[5.5rem]">
                                ”
                            </span>
                            <p className="relative max-w-xl pl-1 text-lg leading-9 text-[#25324a] sm:text-[1.05rem] sm:leading-8">
                                TaskTap has completely redefined property management.
                                The professionals are consistently of a higher caliber
                                than any other platform. It&apos;s the ultimate home
                                concierge.
                            </p>
                        </div>

                        <div className="mt-8 flex items-center gap-4">
                            <div className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-2xl bg-gradient-to-br from-[#23344a] to-[#0f172a] text-xl font-extrabold text-white shadow-[0_18px_34px_-24px_rgba(15,23,42,0.7)]">
                                JS
                            </div>
                            <div>
                                <p className="text-xl font-bold text-[#25324a]">
                                    Jameson Sterling
                                </p>
                                <p className="text-base font-semibold text-[#667a9b]">
                                    Real Estate Developer
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className={`flex min-h-[9.5rem] flex-col items-center justify-center rounded-[1.8rem] border border-slate-200/70 px-6 py-6 text-center shadow-[0_18px_44px_-32px_rgba(31,42,68,0.18)] ${
                                    stat.featured
                                        ? "border-transparent bg-[#1f53ab]"
                                        : "bg-white"
                                }`}
                            >
                                <p className={`font-manrope text-4xl font-extrabold tracking-[-0.04em] ${stat.tone}`}>
                                    {stat.value}
                                </p>
                                <p
                                    className={`mt-2 text-sm font-bold uppercase tracking-[0.18em] ${
                                        stat.featured
                                            ? "text-white/75"
                                            : "text-[#667a9b]"
                                    }`}
                                >
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
