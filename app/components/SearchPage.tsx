import Image from "next/image";

function SearchIcon() {
    return (
        <svg
            aria-hidden="true"
            className="h-6 w-6 text-[#1d55aa]"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0a7 7 0 0114 0z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
            />
        </svg>
    );
}

export default function SearchPage() {
    return (
        <section className="relative isolate flex min-h-[680px] w-full items-center justify-center overflow-hidden bg-white px-4 py-16 sm:min-h-[760px] sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute inset-0 z-0">
                <Image
                    src="/images/searchimage.png"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="hidden sm:block object-cover object-center"
                />

                <div className="absolute inset-0 bg-white/10 sm:bg-white/5" />
            </div>

            <div className="relative z-10 flex w-full max-w-5xl flex-col items-center text-center">
                <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-white/18 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2b8a4a] shadow-[0_12px_30px_rgba(31,42,68,0.12)] backdrop-blur-md sm:mb-9 sm:px-5 sm:text-xs">
                    <span className="h-2 w-2 rounded-full bg-[#2b8a4a]" />
                    Premium Home Concierge
                </div>

                <h1 className="font-manrope max-w-4xl text-[3.4rem] font-bold leading-[0.95] tracking-[-0.05em] text-[#1f2a44] sm:text-[4.75rem] md:text-[5.9rem]">
                    Home care,
                    <br />
                    <span className="bg-gradient-to-r from-[#1d55aa] via-[#1a7b88] to-[#2d8c3c] bg-clip-text text-transparent">
                        reimagined.
                    </span>
                </h1>

                <div className="mt-9 flex w-full max-w-[760px] flex-col items-stretch gap-3 rounded-[1.7rem] bg-white p-2.5 shadow-[0_28px_80px_rgba(20,36,75,0.16)] sm:mt-11 sm:flex-row sm:items-center sm:gap-3 sm:p-3">
                    <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-2.5 sm:px-5 sm:py-4">
                        <SearchIcon />
                        <input
                            type="text"
                            placeholder="What service do you need today?"
                            className="w-full border-none bg-transparent text-sm text-[#20304d] outline-none placeholder:text-[#8fa1bf] sm:text-base"
                        />
                    </div>

                    <button className="rounded-[1.2rem] bg-gradient-to-r from-[#1d55aa] to-[#2d8c3c] px-7 py-3.5 text-base font-bold text-white transition hover:opacity-95 sm:min-w-[184px] sm:px-8 sm:py-5">
                        Get Started
                    </button>
                </div>

                <div className="mt-10 flex flex-col items-center gap-4 sm:mt-14 sm:flex-row sm:gap-5">
                    <Image
                        src="/images/searchcustomers.png"
                        alt="Happy TaskTap specialists"
                        width={156}
                        height={52}
                        className="h-[52px] w-auto object-contain"
                    />

                    <div className="text-center sm:text-left">
                        <p className="text-[1.15rem] font-extrabold text-[#1f2a44] sm:text-[1.35rem]">
                            2,500+ Specialists
                        </p>
                        <p className="text-base text-[#5c6e8c]">Vetted and ready to help</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
