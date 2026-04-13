import Image from "next/image";

const services = [
    {
        title: "Electrical Systems",
        description:
            "From lighting design to panel upgrades and smart automation integration. Certified safe and precise.",
        price: "₹399.00",
        image: "/images/electrical.png",
        imageAlt: "Technician working on an electrical panel",
        accent: "text-[#1c4fa8]",
        icon: (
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
                <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
            </svg>
        ),
    },
    {
        title: "Master Plumbing",
        description:
            "Emergency repairs, designer fixture installation, and whole-house filtration solutions for modern living.",
        price: "₹299.00",
        image: "/images/plumbing.png",
        imageAlt: "Modern chrome faucet over a sink",
        accent: "text-[#2f7d32]",
        icon: (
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
                <path d="m14.7 6.3 3 3" />
                <path d="M10 8.5 15.5 14" />
                <path d="m8.1 10.4-4.8 4.8a2 2 0 0 0 0 2.8l2.7 2.7a2 2 0 0 0 2.8 0l4.8-4.8" />
                <path d="m16.4 3.6 4 4a2 2 0 0 1 0 2.8l-1.5 1.5-6.8-6.8 1.5-1.5a2 2 0 0 1 2.8 0Z" />
            </svg>
        ),
    },
    {
        title: "Custom Woodworking",
        description:
            "Bespoke cabinetry, furniture restoration, and structural enhancements crafted with artisan heritage.",
        price: "₹299.00",
        image: "/images/wood.png",
        imageAlt: "Carpenter sanding a wooden board",
        accent: "text-[#1c4fa8]",
        icon: (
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
                <path d="m3 21 8.5-8.5" />
                <path d="m14 7 3 3" />
                <path d="m5 19 3 3" />
                <path d="M14 4.5 19.5 10a2.1 2.1 0 0 1 0 3L15 17.5 6.5 9l4.5-4.5a2.1 2.1 0 0 1 3 0Z" />
            </svg>
        ),
    },
];

export default function TaskCard() {
    return (
        <section className="bg-[#fbfbf8] px-3 py-12 text-slate-900 sm:px-4 sm:py-14 lg:px-6 lg:py-16">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-xl space-y-3">
                        <h1 className="font-manrope text-2xl font-extrabold leading-[0.98] tracking-[-0.04em] text-[#22304a] sm:text-3xl lg:text-[3rem]">
                            Expert solutions for every corner of your home.
                        </h1>
                        <p className="max-w-lg text-sm leading-6 text-slate-500 sm:text-base">
                            Curated premium services delivered by top-tier professionals
                            with a focus on precision and reliability.
                        </p>
                    </div>

                    <button className="inline-flex w-fit items-center gap-2 rounded-full bg-[#eef2f8] px-4 py-2.5 text-xs font-semibold text-[#1c4fa8] transition hover:bg-[#e5ebf6] sm:px-5 sm:text-sm">
                        Explore All Services
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </button>
                </div>

                <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-3">
                    {services.map((service) => (
                        <article
                            key={service.title}
                            className="overflow-hidden rounded-[1.35rem] border border-slate-200/60 bg-[#f2f4ef] shadow-[0_24px_80px_-56px_rgba(15,23,42,0.45)]"
                        >
                            <div className="relative h-48 overflow-hidden sm:h-52">
                                <Image
                                    src={service.image}
                                    alt={service.imageAlt}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                    className="object-cover"
                                />
                                <div
                                    className={`absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ${service.accent}`}
                                >
                                    {service.icon}
                                </div>
                            </div>

                            <div className="space-y-4 p-4 sm:p-5">
                                <div className="space-y-2.5">
                                    <h2 className="font-manrope text-[1.4rem] font-extrabold tracking-[-0.03em] text-[#22304a] sm:text-2xl">
                                        {service.title}
                                    </h2>
                                    <p className="text-sm leading-6 text-slate-500 sm:text-[0.95rem]">
                                        {service.description}
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-end sm:justify-between">
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                                            Starts at
                                        </p>
                                        <p className={`mt-1 text-2xl font-extrabold ${service.accent} sm:text-[1.7rem]`}>
                                            {service.price}
                                        </p>
                                    </div>

                                    <button
                                        className={`inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-[0_16px_32px_-24px_rgba(15,23,42,0.65)] transition hover:opacity-95 ${service.title === "Master Plumbing"
                                            ? "bg-[#2f7d32]"
                                            : "bg-[#1c4fa8]"
                                            }`}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
