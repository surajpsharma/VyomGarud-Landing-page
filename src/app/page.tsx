export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-8 md:px-10 md:py-12">
        {/* Top navigation */}
        <header className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.5)]" />
            <div className="flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
                VyomGarud
              </span>
              <span className="text-[10px] text-zinc-500">
                Precision UAV Systems
              </span>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#about" className="hover:text-sky-300">
              About
            </a>
            <a href="#capabilities" className="hover:text-sky-300">
              Capabilities
            </a>
            <a href="#highlights" className="hover:text-sky-300">
              Technology
            </a>
            <a href="#contact" className="hover:text-sky-300">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="hidden items-center justify-center rounded-full border border-sky-400/40 px-4 py-2 text-xs font-medium text-slate-50 backdrop-blur transition-colors hover:border-sky-300 md:inline-flex"
          >
            Get in touch
          </a>
        </header>

        {/* Main content sections */}
        <div className="grid flex-1 gap-16 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:py-20">
          {/* Hero section */}
          <section className="flex flex-col justify-center gap-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-200 shadow-[0_0_40px_rgba(56,189,248,0.5)]">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              <span>New generation UAV intelligence</span>
            </div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              VyomGarud
            </h1>
            <p className="max-w-xl text-lg font-medium text-slate-100 md:text-xl">
              Precision-Engineered UAV Systems for a Smarter, Safer Sky
            </p>
            <p className="max-w-xl text-sm leading-relaxed text-slate-300 md:text-base">
              Cutting-edge autonomous drones built for defense, industrial, and advanced
              surveillance missions.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_45px_rgba(15,23,42,0.8)] transition-transform hover:-translate-y-0.5 hover:from-sky-400 hover:to-cyan-300"
              >
                Explore Our Capabilities
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-600 px-7 py-3 text-sm font-medium text-slate-100 backdrop-blur transition-colors hover:border-sky-400 hover:text-sky-300"
              >
                Contact Us
              </a>
            </div>
          </section>

          {/* Hero visual panel */}
          <section className="flex items-center justify-center">
            <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-[0_30px_100px_rgba(15,23,42,0.9)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.25),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(56,189,248,0.25),_transparent_55%)]" />
              <div className="relative flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-300">
                    Mission snapshot
                  </p>
                  <span className="rounded-full bg-sky-500/10 px-3 py-1 text-[10px] font-medium text-sky-200">
                    Live
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div className="space-y-1 rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                    <p className="text-[10px] uppercase tracking-wide text-zinc-500">Role</p>
                    <p className="text-sm font-semibold">Tactical ISR</p>
                    <p className="text-[11px] text-zinc-400">Border & perimeter surveillance</p>
                  </div>
                  <div className="space-y-1 rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                    <p className="text-[10px] uppercase tracking-wide text-zinc-500">Endurance</p>
                    <p className="text-sm font-semibold">+4 hrs</p>
                    <p className="text-[11px] text-zinc-400">Optimized for long-range ops</p>
                  </div>
                  <div className="space-y-1 rounded-xl border border-slate-700 bg-slate-950/60 p-3">
                    <p className="text-[10px] uppercase tracking-wide text-zinc-500">Payload</p>
                    <p className="text-sm font-semibold">Multi‑sensor</p>
                    <p className="text-[11px] text-zinc-400">EO/IR, LiDAR, custom</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1 rounded-xl border border-sky-400/40 bg-sky-500/10 p-3">
                    <p className="text-[10px] uppercase tracking-wide text-sky-300">Autonomy</p>
                    <p className="text-sm font-semibold text-sky-100">AI flight planning</p>
                    <p className="text-[11px] text-sky-200/80">Dynamic rerouting & swarm-ready</p>
                  </div>
                  <div className="space-y-1 rounded-xl border border-cyan-400/40 bg-cyan-500/10 p-3">
                    <p className="text-[10px] uppercase tracking-wide text-cyan-300">Security</p>
                    <p className="text-sm font-semibold text-cyan-100">End-to-end encrypted</p>
                    <p className="text-[11px] text-cyan-200/80">Hardened links & telemetry</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* About section */}
        <section id="about" className="border-t border-slate-800 py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[0.9fr_minmax(0,1.5fr)]">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                About
              </p>
              <h2 className="text-2xl font-semibold md:text-3xl">About VyomGarud</h2>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-200 md:text-base">
              <p>
                VyomGarud is an advanced UAV technology company focused on building high-reliability,
                military-grade drone systems.
              </p>
              <p>
                Our mission is to deliver precision engineering, intelligent autonomy, and superior
                performance to organizations that operate in the most demanding environments.
              </p>
              <p>
                From defense to disaster response, we empower teams with unmanned aerial solutions
                that are fast, secure, and field-ready.
              </p>
            </div>
          </div>
        </section>

        {/* Capabilities section */}
        <section id="capabilities" className="border-t border-slate-800 py-12 md:py-16">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                  Capabilities
                </p>
                <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                  UAV systems built for real operations
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-400">
                A fleet of platforms tailored for tactical surveillance, industrial inspection,
                rapid response, and mission-specific integrations.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="group rounded-2xl border border-slate-700 bg-slate-900/60 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.8)] transition-transform hover:-translate-y-1 hover:border-sky-400/60">
                <h3 className="text-lg font-semibold">Tactical Surveillance Drones</h3>
                <p className="mt-3 text-sm text-slate-300">
                  Autonomous long-range drones designed for real-time reconnaissance, border
                  security, and high-risk operational zones.
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-700 bg-slate-900/60 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.8)] transition-transform hover:-translate-y-1 hover:border-cyan-400/60">
                <h3 className="text-lg font-semibold">Industrial Inspection UAVs</h3>
                <p className="mt-3 text-sm text-zinc-400">
                  High-accuracy inspection systems built for critical infrastructure — pipelines,
                  power grids, and large-scale facilities.
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-700 bg-slate-900/60 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.8)] transition-transform hover:-translate-y-1 hover:border-amber-400/60">
                <h3 className="text-lg font-semibold">Rapid-Deployment Quadcopters</h3>
                <p className="mt-3 text-sm text-zinc-400">
                  Lightweight, durable, and highly responsive drones optimized for emergency
                  operations and search-and-rescue tasks.
                </p>
              </div>

              <div className="group rounded-2xl border border-slate-700 bg-slate-900/60 p-6 shadow-[0_18px_50px_rgba(15,23,42,0.8)] transition-transform hover:-translate-y-1 hover:border-purple-400/60">
                <h3 className="text-lg font-semibold">Custom UAV Integrations</h3>
                <p className="mt-3 text-sm text-zinc-400">
                  Tailor-made drone systems with specialized sensors, AI modules, and
                  mission-specific hardware.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights / Technology section */}
        <section
          id="highlights"
          className="border-t border-slate-800 bg-slate-950/60 py-10 md:py-12"
        >
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6">
              <h3 className="text-base font-semibold">Military-Grade Build Quality</h3>
              <p className="mt-3 text-sm text-zinc-400">
                Engineered for reliability in extreme environments.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6">
              <h3 className="text-base font-semibold">AI-Powered Autonomy</h3>
              <p className="mt-3 text-sm text-zinc-400">
                Smarter navigation, better mission success, zero guesswork.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6">
              <h3 className="text-base font-semibold">End-to-End Security</h3>
              <p className="mt-3 text-sm text-zinc-400">
                Encrypted communication, secure data handling, and trusted performance.
              </p>
            </div>
          </div>
        </section>

        {/* Contact section */}
        <section id="contact" className="border-t border-slate-800 py-12 md:py-16">
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)]">
            <div className="space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                Contact
              </p>
              <h2 className="text-2xl font-semibold md:text-3xl">Contact Us</h2>
              <p className="text-sm text-slate-200 md:text-base">
                Have a requirement or partnership in mind? We&apos;d love to collaborate.
              </p>
              <div className="space-y-2 text-sm text-slate-200">
                <p>
                  <span className="text-zinc-500">Email:</span> contact@vyomgarud.com
                </p>
                <p>
                  <span className="text-zinc-500">Phone:</span> +91 88814 44693
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-700 bg-slate-950/70 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.9)] md:p-8">
              <h3 className="text-sm font-semibold text-slate-100">Quick Form</h3>
              <p className="mt-2 text-xs text-slate-400">
                Share a few details and we&apos;ll get back within 1–2 business days.
              </p>
              <form className="mt-6 space-y-4" action="#" method="post">
                <div className="space-y-2 text-sm">
                  <label htmlFor="name" className="text-slate-200">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="h-10 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 text-sm text-slate-50 outline-none ring-0 transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/30"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <label htmlFor="email" className="text-slate-200">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="h-10 w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 text-sm text-slate-50 outline-none ring-0 transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/30"
                    placeholder="you@example.com"
                  />
                </div>
                <div className="space-y-2 text-sm">
                  <label htmlFor="message" className="text-slate-200">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-slate-50 outline-none ring-0 transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/30"
                    placeholder="Tell us about your mission or requirement"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-sky-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_18px_45px_rgba(15,23,42,0.9)] transition-transform hover:-translate-y-0.5 hover:from-sky-400 hover:to-cyan-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} VyomGarud. All rights reserved.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
