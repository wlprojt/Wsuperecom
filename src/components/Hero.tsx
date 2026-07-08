import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#0B1120] text-white">

      {/* Background */}
      <div className="absolute inset-0">

        {/* Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] bg-[size:50px_50px]" />

        {/* Aurora */}
        <div className="absolute -top-40 left-10 h-96 w-96 rounded-full bg-indigo-500/30 blur-[140px]" />
        <div className="absolute right-0 top-20 h-[450px] w-[450px] rounded-full bg-purple-500/30 blur-[150px]" />
        <div className="absolute bottom-0 left-1/3 h-[350px] w-[350px] rounded-full bg-cyan-400/20 blur-[140px]" />

      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-20 px-6 py-24 lg:grid-cols-2">

        {/* Left */}

        <div>

          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm backdrop-blur-xl">
            🚀 Production Ready Authentication
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
            Authentication
            <br />
            made
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              {" "}beautiful
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-300">
            Build secure authentication using Next.js, Supabase,
            Middleware, Protected Routes, Google Login,
            Email Verification and modern UI in minutes.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/register"
              className="rounded-xl bg-white px-7 py-4 font-semibold text-black transition hover:scale-105"
            >
              Get Started →
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-white/20 bg-white/5 px-7 py-4 backdrop-blur-xl transition hover:bg-white/10"
            >
              Login
            </Link>

          </div>

          <div className="mt-12 flex flex-wrap gap-8 text-sm text-slate-400">

            <div>
              <p className="text-3xl font-bold text-white">99.99%</p>
              <p>Secure Sessions</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">JWT</p>
              <p>Authentication</p>
            </div>

            <div>
              <p className="text-3xl font-bold text-white">SSR</p>
              <p>Protected Pages</p>
            </div>

          </div>

        </div>

        {/* Right */}

        <div className="relative">

          {/* Glow */}
          <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl" />

          <div className="relative rounded-[32px] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-2xl">

            {/* Browser */}

            <div className="mb-6 flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
            </div>

            {/* Dashboard */}

            <div className="space-y-5">

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                <p className="text-sm text-slate-400">
                  Logged in User
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  john@example.com
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-5">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-slate-400">Sessions</p>
                  <h2 className="mt-3 text-4xl font-bold">12</h2>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <p className="text-slate-400">Devices</p>
                  <h2 className="mt-3 text-4xl font-bold">4</h2>
                </div>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                <p className="mb-5 text-slate-400">
                  Authentication Progress
                </p>

                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" />
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}