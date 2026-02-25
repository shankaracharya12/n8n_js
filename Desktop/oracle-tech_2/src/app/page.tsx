export default function Home() {
  return (
    <div className="space-y-24 pb-16 pt-6">
      
      <section className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-500/15 px-3 py-1 text-xs font-medium uppercase tracking-[0.25em] text-red-200">
            Oracle Tech
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.9)]" />
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
            Integrated technology for{" "}
            <span className="bg-gradient-to-r from-red-400 via-red-300 to-red-500 bg-clip-text text-transparent">
              hardware, software
            </span>{" "}
            and security.
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Oracle Tech is a full-stack technology partner, specialising in the
            wholesale of electronic and telecommunications equipment, custom
            software publishing, enterprise-grade programming, and intelligent
            security systems.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-red-500 px-6 py-2.5 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400"
            >
              Talk to our team
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-6 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-red-500/60 hover:bg-zinc-900"
            >
              View all services
            </a>
          </div>

          <dl className="grid gap-4 text-xs text-zinc-400 sm:grid-cols-3">
            <div>
              <dt className="font-medium text-zinc-300">Industries</dt>
              <dd> Finance, retail, smart infrastructure</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-300">Coverage</dt>
              <dd>Wholesale distribution & end‑to‑end solutions</dd>
            </div>
            <div>
              <dt className="font-medium text-zinc-300">Focus</dt>
              <dd>Reliability, scalability, and security by design</dd>
            </div>
          </dl>
        </div>

        <div className="relative hidden h-[320px] rounded-3xl border border-red-500/40 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 shadow-[0_0_40px_rgba(0,0,0,0.75)] md:block">
          <div className="flex items-center justify-between text-[11px] text-zinc-400">
            <span className="uppercase tracking-[0.25em] text-red-300">
              Systems View
            </span>
            <span>Live topology</span>
          </div>
          <div className="mt-6 grid h-[220px] grid-cols-3 gap-3 text-[11px]">
            <div className="space-y-3">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Wholesale
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-50">
                  Devices & infrastructure
                </p>
                <p className="mt-2 text-[11px] text-zinc-400">
                  Network hardware, components.
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Security
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-50">
                  Perimeter & cyber
                </p>
                <p className="mt-2 text-[11px] text-zinc-400">
                  CCTV, access control, monitoring.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="h-full rounded-2xl border border-red-500/60 bg-red-500/15 p-3">
                <p className="text-[10px] uppercase tracking-[0.24em] text-red-200">
                  Core
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-50">
                  Oracle Tech Platform
                </p>
                <p className="mt-2 text-[11px] text-red-100/80">
                  Unified layer connecting hardware, software, and security with
                  real‑time telemetry and control.
                </p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Software
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-50">
                  Products & publishing
                </p>
                <p className="mt-2 text-[11px] text-zinc-400">
                  Licensing, SaaS, custom platforms.
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/80 p-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                  Programming
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-50">
                  Engineering team
                </p>
                <p className="mt-2 text-[11px] text-zinc-400">
                  Full‑stack, cloud, embedded and integrations.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] text-zinc-400">
            <span>End‑to‑end visibility</span>
            <span className="text-red-300">99.99% uptime target</span>
          </div>
        </div>
      </section>

      <section id="services" className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              Services built around your organisation
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-300">
              From sourcing hardware to deploying secure, production‑ready
              software, Oracle Tech covers every layer of your technology
              stack.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <article
            id="wholesale"
            className="group rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-red-500/60 hover:bg-zinc-900"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-red-300">
              Wholesale electronics & telecom
            </p>
            <h3 className="mt-3 text-lg font-semibold text-zinc-50">
              Enterprise‑grade hardware, ready to deploy
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Sourcing and distribution of network equipment, telecom devices,
              servers, and components with predictable lead times and certified
              supply chains.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-zinc-300">
              <li>· Network switches, routers, and firewalls</li>
              <li>· Wireless, fibre, and last‑mile connectivity hardware</li>
              <li>· Bulk component supply for integrators and retailers</li>
            </ul>
          </article>

          <article
            id="software"
            className="group rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-red-500/60 hover:bg-zinc-900"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-red-300">
              Software publishing
            </p>
            <h3 className="mt-3 text-lg font-semibold text-zinc-50">
              From concept to market‑ready products
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              We design, build, license and maintain modern software products,
              from internal tools to commercial platforms.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-zinc-300">
              <li>· SaaS platforms and customer portals</li>
              <li>· Licensing, distribution and update channels</li>
              <li>· Long‑term maintenance and release management</li>
            </ul>
          </article>

          <article
            id="programming"
            className="group rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-red-500/60 hover:bg-zinc-900"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-red-300">
              Computer programming activities
            </p>
            <h3 className="mt-3 text-lg font-semibold text-zinc-50">
              Dedicated engineering teams
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Full‑stack development services that connect your hardware,
              back‑end, and front‑end into one reliable system.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-zinc-300">
              <li>· APIs, integrations and cloud‑native back‑ends</li>
              <li>· Dashboards, portals, and mobile applications</li>
              <li>· Embedded and edge computing where needed</li>
            </ul>
          </article>

          <article
            id="security"
            className="group rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-red-500/60 hover:bg-zinc-900"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-red-300">
              Security system activities
            </p>
            <h3 className="mt-3 text-lg font-semibold text-zinc-50">
              Physical and digital security in one view
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Design, deployment and monitoring of security systems that unify
              CCTV, access control, alarms and cyber telemetry.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-zinc-300">
              <li>· Site assessments and system architecture</li>
              <li>· Multi‑site monitoring and alerting</li>
              <li>· Integration with identity and IT systems</li>
            </ul>
          </article>
        </div>
      </section>

      <section
        id="contact"
        className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8"
      >
        <div className="grid gap-8 md:grid-cols-[3fr,2fr] md:items-center">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              Ready to design your next system?
            </h2>
            <p className="mt-3 max-w-xl text-sm text-zinc-300">
              Share how you operate today and what you want to achieve. Our
              team will map out hardware, software, and security options
              tailored to your organisation.
            </p>
          </div>
          <div className="space-y-3 text-sm text-zinc-300">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Email
              </span>
              <a
                href="mailto:oracletech222@gmail.com"
                className="text-red-300 hover:text-red-200"
              >
                oracletech222@gmail.com
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Phone
              </span>
              <a
                href="tel:+9779844901712"
                className="text-red-300 hover:text-red-200"
              >
                +977 9844901712
              </a>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Address
              </span>
              <span>Pokhara 6, Jarebar, Nepal</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-400">
                Typical engagement
              </span>
              <span>Discovery → architecture → deployment → support</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
