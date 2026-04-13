export default function LandingCta() {
    return (
        <section className="bg-[#F8FAFC] px-3 pb-16 pt-2 sm:px-4 sm:pb-20 lg:px-6 lg:pb-24">
            <div className="mx-auto max-w-6xl">
                <div className="overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-[#1f53ab] via-[#19607c] to-[#2f8736] px-6 py-14 text-center shadow-[0_28px_70px_-38px_rgba(15,23,42,0.45)] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
                    <h2 className="mx-auto max-w-4xl font-manrope text-4xl font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-[5rem]">
                        Ready to elevate your home?
                    </h2>

                    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:mt-12 sm:flex-row sm:gap-5">
                        <button className="inline-flex min-w-[260px] items-center justify-center rounded-[1.4rem] bg-white px-8 py-5 text-xl font-bold text-[#1f53ab] shadow-[0_18px_40px_-30px_rgba(15,23,42,0.55)] transition hover:bg-[#f7f9fc]">
                            Book Your Specialist
                        </button>

                        <button className="inline-flex min-w-[260px] items-center justify-center rounded-[1.4rem] border border-white/15 bg-white/10 px-8 py-5 text-xl font-bold text-white backdrop-blur-[2px] transition hover:bg-white/15">
                            Join as a Tasker
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
