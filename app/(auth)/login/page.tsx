import Image from "next/image";
import Link from "next/link";

const avatars = [
  {
    name: "Daniel",
    initials: "D",
    accent: "from-[#0b4f91] to-[#3a7fe0]",
  },
  {
    name: "Sophia",
    initials: "S",
    accent: "from-[#174d7e] to-[#55a4b7]",
  },
  {
    name: "Marcus",
    initials: "M",
    accent: "from-[#2e7f6e] to-[#78bf6b]",
  },
];

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f4f6fb] font-manrope text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[1.18fr_0.82fr]">
        <section className="relative hidden overflow-hidden lg:flex">
          <div className="absolute inset-0">
            <Image
              src="/images/loginimage.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 0vw, 55vw"
              className="object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(4,68,110,0.82)_0%,rgba(34,118,119,0.72)_45%,rgba(110,178,123,0.58)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(169,224,202,0.22),transparent_34%)]" />

          <div className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-9 py-8 xl:px-12 xl:py-9">
            

            <div className="w-full max-w-lg space-y-6 text-white">
              <div className="space-y-4">
                <h1 className="max-w-md text-[2.8rem] leading-[1.04] font-extrabold tracking-[-0.05em] xl:text-[3.7rem]">
                  Professional Care For Your Private Sanctuary.
                </h1>
                <p className="max-w-lg text-base leading-7 text-white/84">
                  Experience the next generation of home maintenance. From
                  artisan carpentry to technical plumbing, we connect you with
                  vetted experts who treat your home like their own.
                </p>
              </div>

              <div className="space-y-3 pt-3">
                <div className="flex items-center gap-3">
                  <div className="flex">
                    {avatars.map((avatar, index) => (
                      <div
                        key={avatar.name}
                        className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-br text-[11px] font-bold text-white shadow-lg ${
                          avatar.accent
                        } ${
                          index === 0 ? "" : "-ml-3"
                        }`}
                      >
                        <span aria-hidden="true">{avatar.initials}</span>
                        <span className="sr-only">{avatar.name}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-base font-medium tracking-[0.16em] text-white/92 uppercase">
                    +2.5K Taskers Online
                  </p>
                </div>

                <p className="text-xs tracking-[0.2em] text-white/58 uppercase">
                  © 2024 TaskTap. Premium home concierge.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 lg:px-7">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(14,78,134,0.08),transparent_42%)]" />
          <div className="absolute inset-x-0 top-0 h-72 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),transparent)]" />

          <div className="relative z-10 w-full max-w-[400px] rounded-[24px] bg-white/86 px-4 py-6 shadow-[0_25px_80px_rgba(15,45,90,0.12)] ring-1 ring-white/70 backdrop-blur sm:px-6 sm:py-7">
            <div className="flex flex-col items-center text-center">
              <Image
                src="/images/logo.png"
                alt="TaskTap logo"
                width={76}
                height={76}
                priority
                className="h-16 w-16 object-contain"
              />
              <p className="mt-1.5 text-[10px] tracking-[0.3em] text-slate-500 uppercase">
                Digital Concierge
              </p>

              <h2 className="mt-5 text-[2.1rem] font-extrabold tracking-[-0.04em] text-slate-900 sm:text-[2.6rem]">
                Welcome Back
              </h2>
              <p className="mt-2.5 max-w-[18rem] text-sm leading-6 text-slate-500">
                Sign in to manage your premium home services.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 rounded-xl bg-[#eef2f8] p-1">
              <button
                type="button"
                className="rounded-[10px] bg-white px-3 py-3 text-sm font-bold text-[#0b4f91] shadow-[0_12px_30px_rgba(15,45,90,0.08)]"
              >
                User Login
              </button>
              <button
                type="button"
                className="rounded-[10px] px-3 py-3 text-sm font-semibold text-slate-500"
              >
                Tasker Login
              </button>
            </div>

            <button
              type="button"
              className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 shadow-[0_14px_30px_rgba(15,45,90,0.06)] transition hover:border-slate-300 hover:shadow-[0_18px_32px_rgba(15,45,90,0.1)]"
            >
              <GoogleIcon />
              Continue with Google
            </button>

            <div className="mt-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-[10px] tracking-[0.28em] text-slate-400 uppercase">
                Or with email
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <form className="mt-5 space-y-4">
              <label className="block space-y-2.5">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-slate-600 uppercase">
                  Email Address
                </span>
                <input
                  type="email"
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-transparent bg-[#f1f4f9] px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0b4f91] focus:bg-white focus:ring-4 focus:ring-[#0b4f91]/10"
                />
              </label>

              <label className="block space-y-2.5">
                <span className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-slate-600 uppercase">
                    Password
                  </span>
                  <a
                    href="#"
                    className="text-xs font-semibold text-[#0b4f91] transition hover:text-[#083f74]"
                  >
                    Forgot?
                  </a>
                </span>
                <div className="relative">
                  <input
                    type="password"
                    value="password"
                    readOnly
                    className="w-full rounded-xl border border-transparent bg-[#f1f4f9] px-4 py-3 pr-11 text-sm tracking-[0.28em] text-slate-500 outline-none transition focus:border-[#0b4f91] focus:bg-white focus:ring-4 focus:ring-[#0b4f91]/10"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-slate-300">
                    <EyeIcon />
                  </span>
                </div>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-[#0b4f91] focus:ring-[#0b4f91]/20"
                />
                <span>Keep me signed in for 30 days</span>
              </label>

              <Link href = '/'>
                 <button
                type="submit"
                className="w-full rounded-xl bg-[#0b4f91] px-5 py-3.5 text-base font-bold text-white shadow-[0_18px_38px_rgba(11,79,145,0.3)] transition hover:bg-[#083f74]"
              >
                Sign In to TaskTap
              </button>
              </Link>

           
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              New to TaskTap?{" "}
              <a
                href="#"
                className="font-bold text-[#0b4f91] transition hover:text-[#083f74]"
              >
                Create an account
              </a>
            </p>

            <div className="mt-6 flex items-center justify-center gap-5 text-[10px] tracking-[0.18em] text-slate-400 uppercase">
              <a href="#" className="transition hover:text-slate-600">
                Help Center
              </a>
              <a href="#" className="transition hover:text-slate-600">
                Privacy
              </a>
              <a href="#" className="transition hover:text-slate-600">
                Terms
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
    >
      <path
        d="M21.805 12.23c0-.679-.055-1.175-.174-1.688H12.2v3.662h5.537c-.112.91-.717 2.282-2.061 3.201l-.019.122 2.986 2.268.207.02c1.905-1.716 2.955-4.241 2.955-7.585Z"
        fill="#4285F4"
      />
      <path
        d="M12.2 21.9c2.712 0 4.985-.873 6.646-2.383l-3.174-2.41c-.849.578-1.986.983-3.472.983-2.657 0-4.912-1.716-5.716-4.09l-.118.01-3.105 2.356-.041.11C4.873 19.7 8.269 21.9 12.2 21.9Z"
        fill="#34A853"
      />
      <path
        d="M6.484 14c-.211-.612-.331-1.266-.331-1.944 0-.678.12-1.331.321-1.943l-.006-.13-3.144-2.394-.103.048C2.548 8.968 2.2 10.452 2.2 12.056c0 1.604.348 3.088 1.021 4.419L6.484 14Z"
        fill="#FBBC05"
      />
      <path
        d="M12.2 6.022c1.876 0 3.138.795 3.859 1.458l2.819-2.686C17.176 3.19 14.912 2.2 12.2 2.2 8.269 2.2 4.873 4.399 3.221 7.637l3.253 2.476c.813-2.373 3.068-4.09 5.726-4.09Z"
        fill="#EB4335"
      />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
