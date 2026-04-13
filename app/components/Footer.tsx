import Image from "next/image";

const footerGroups = [
    {
        title: "Services",
        links: ["Electrical", "Plumbing", "Carpentry", "Smart Home"],
    },
    {
        title: "Company",
        links: ["About Us", "Become a Tasker", "Careers", "Support"],
    },
    {
        title: "Legal",
        links: ["Privacy", "Terms"],
    },
];

function GlobeIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18" />
            <path d="M12 3a14.5 14.5 0 0 1 0 18" />
            <path d="M12 3a14.5 14.5 0 0 0 0 18" />
        </svg>
    );
}

function ShareIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.6 10.7 6.8-3.9" />
            <path d="m8.6 13.3 6.8 3.9" />
        </svg>
    );
}

export default function Footer() {
    return (
        <footer className="bg-[#04091d] px-3 pb-8 pt-12 text-white sm:px-4 lg:px-6 lg:pt-14">
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-12 border-b border-white/6 pb-12 lg:grid-cols-[1.35fr_repeat(3,0.7fr)] lg:gap-10">
                    <div className="max-w-md">
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/logo.png"
                                alt="TaskTap logo"
                                width={46}
                                height={46}
                                className="h-11 w-11 object-contain"
                            />
                            <span className="font-manrope text-3xl font-extrabold tracking-[-0.03em] text-white">
                                TaskTap
                            </span>
                        </div>

                        <p className="mt-8 max-w-[24rem] text-sm leading-10 text-[#8c98b4] sm:text-[1.05rem] sm:leading-9">
                            Defining the new standard of premium home services.
                            Connecting discerning homeowners with elite
                            craftsmanship.
                        </p>

                        <div className="mt-10 flex items-center gap-4">
                            <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/8 bg-white/[0.06] text-white transition hover:bg-white/[0.1]">
                                <GlobeIcon />
                            </button>
                            <button className="flex h-14 w-14 items-center justify-center rounded-full border border-white/8 bg-white/[0.06] text-white transition hover:bg-white/[0.1]">
                                <ShareIcon />
                            </button>
                        </div>
                    </div>

                    {footerGroups.map((group) => (
                        <div key={group.title}>
                            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#2f8736]">
                                {group.title}
                            </h3>
                            <ul className="mt-10 space-y-7 text-[0.9rem] text-[#9ca8c1]">
                                {group.links.map((link) => (
                                    <li key={link}>
                                        <a href="#" className="transition hover:text-white">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="pt-10 text-base text-[#66728d] sm:text-[1.05rem]">
                    © 2024 TaskTap. Handcrafted for premium living.
                </div>
            </div>
        </footer>
    );
}
