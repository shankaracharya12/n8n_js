import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="space-y-16 pb-16 pt-6">
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Image
            src="/oracle-tech-logo.png"
            alt="Oracle Tech Logo"
            width={60}
            height={60}
            className="h-15 w-15 object-contain"
          />
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              About Oracle Tech
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Your integrated technology partner
            </p>
          </div>
        </div>

        <div className="prose prose-invert max-w-3xl space-y-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
          <p>
            Oracle Tech is a comprehensive technology solutions provider based
            in Pokhara, Nepal, specializing in the convergence of hardware,
            software, and security systems. We serve businesses and organizations
            that need reliable, scalable technology infrastructure and custom
            solutions.
          </p>

          <p>
            Our mission is to bridge the gap between wholesale electronics
            distribution, custom software development, and integrated security
            systems, delivering end-to-end solutions that grow with your
            organization.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
          What We Do
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]">
            <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
              Wholesale Electronics
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              We source and distribute enterprise-grade network equipment,
              servers, and electronic components. Our
              supply chain is certified and optimized for predictable lead times
              and bulk orders.
            </p>
          </div>

          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]">
            <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
              Software Publishing
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              From concept to market-ready products, we design, build, license,
              and maintain modern software solutions. Our portfolio includes SaaS
              platforms, customer portals, and commercial software products with
              long-term support.
            </p>
          </div>

          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]">
            <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
              Computer Programming
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              Our dedicated engineering teams deliver full-stack development
              services, connecting hardware, back-end systems, and front-end
              applications. We build APIs, integrations, cloud-native back-ends,
              dashboards, and mobile applications.
            </p>
          </div>

          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]">
            <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
              Security Systems
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              We design, deploy, and monitor integrated security systems that
              unify CCTV, access control, alarms, and cyber telemetry. Our
              solutions provide physical and digital security in one unified
              view.
            </p>
          </div>

          <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all duration-300 hover:border-red-500/40 hover:bg-zinc-900/60 hover:shadow-[0_0_20px_rgba(220,38,38,0.15)]">
            <h3 className="text-lg font-semibold text-zinc-50 group-hover:text-red-400 transition-colors">
              AI Automation & Bots
            </h3>
            <p className="mt-2 text-sm text-zinc-300">
              We develop intelligent automation solutions and AI-powered bots
              that streamline workflows, reduce manual tasks, and enhance
              operational efficiency. Our solutions leverage machine learning
              and natural language processing for smart business automation.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-50">
          Our Approach
        </h2>

        <div className="space-y-4 text-sm text-zinc-300">
          <div className="flex gap-4">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-red-500/60 bg-red-500/20 text-xs font-semibold text-red-300">
              1
            </div>
            <div>
              <h4 className="font-semibold text-zinc-50">Discovery</h4>
              <p className="mt-1">
                We start by understanding your current operations, challenges,
                and goals. This includes site assessments, technical audits, and
                requirement gathering.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-red-500/60 bg-red-500/20 text-xs font-semibold text-red-300">
              2
            </div>
            <div>
              <h4 className="font-semibold text-zinc-50">Architecture</h4>
              <p className="mt-1">
                We design integrated solutions that connect hardware, software,
                and security systems into a cohesive, scalable architecture
                tailored to your needs.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-red-500/60 bg-red-500/20 text-xs font-semibold text-red-300">
              3
            </div>
            <div>
              <h4 className="font-semibold text-zinc-50">Deployment</h4>
              <p className="mt-1">
                Our team handles procurement, installation, configuration, and
                integration, ensuring minimal disruption to your operations
                during rollout.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-red-500/60 bg-red-500/20 text-xs font-semibold text-red-300">
              4
            </div>
            <div>
              <h4 className="font-semibold text-zinc-50">Support</h4>
              <p className="mt-1">
                We provide ongoing maintenance, monitoring, updates, and support
                to ensure your systems remain reliable, secure, and up-to-date.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
              Get in Touch
            </h2>
            <p className="mt-3 text-sm text-zinc-300">
              Ready to discuss your technology needs? Contact us to schedule a
              consultation.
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
          </div>
        </div>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-red-500 px-6 py-2.5 text-sm font-medium tracking-wide text-white shadow-[0_0_20px_rgba(248,113,113,0.55)] transition hover:bg-red-400"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
