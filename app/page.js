import Link from "next/link";

const features = [
  {
    title: "Agentic Workflow",
    description: "Use autonomous loops to orchestrate complex tasks with zero manual oversight."
  },
  {
    title: "Realtime Monitoring",
    description: "Track every decision, intermediate result, and outcome in a single unified timeline."
  },
  {
    title: "Safe Guardrails",
    description: "Apply configurable policies to keep your agents aligned with business goals."
  }
];

const resources = [
  { label: "Docs", href: "#docs" },
  { label: "Templates", href: "#templates" },
  { label: "Community", href: "#community" }
];

export default function Page() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-24 px-6 py-16 sm:px-10 lg:py-24">
      <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center rounded-full border border-slate-700 px-3 py-1 text-xs uppercase tracking-wide text-slate-300">
            Autonomous Agent Platform
          </span>
          <h1 className="text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            Build reliable agent teams that always close the loop.
          </h1>
          <p className="max-w-xl text-lg text-slate-300 sm:text-xl">
            Combine reasoning, tools, and guardrails in one cohesive workflow. Launch to production in minutes
            with built-in observability and continuous verification.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="#get-started"
              className="rounded-lg bg-cyan-400 px-6 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:bg-cyan-300"
            >
              Deploy Agents Now
            </Link>
            <Link
              href="#book-demo"
              className="rounded-lg border border-slate-600 px-6 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Book a Demo
            </Link>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-400">
            {resources.map((item) => (
              <Link key={item.label} className="transition hover:text-cyan-300" href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700/80 bg-slate-900/80 p-8">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white">Live Scenario</h2>
            <span className="text-xs text-emerald-400">Operational</span>
          </div>
          <dl className="mt-6 space-y-4 text-sm text-slate-300">
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Objective</dt>
              <dd className="mt-1 text-base text-white">Launch weekly product intelligence briefing.</dd>
            </div>
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Actions</dt>
              <dd className="mt-1 text-white">
                Research trends → Summarize findings → Email stakeholders → Schedule follow-up Q&amp;A.
              </dd>
            </div>
            <div className="rounded-xl border border-slate-700/60 bg-slate-900/80 p-4">
              <dt className="text-xs uppercase tracking-wide text-slate-400">Confidence Score</dt>
              <dd className="mt-1 text-emerald-400">98%</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-900/80"
          >
            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{feature.description}</p>
          </article>
        ))}
      </section>

      <section
        id="get-started"
        className="overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-r from-cyan-500/10 via-slate-900 to-slate-950 p-10"
      >
        <div className="max-w-3xl space-y-6">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Spin up production-ready agents.</h2>
          <p className="text-lg text-slate-200">
            Connect tools, define constraints, and iterate safely. Deploy with confidence using built-in rollback
            and monitoring.
          </p>
          <div className="flex flex-col gap-3 text-sm text-slate-200 sm:flex-row">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              24/7 agent oversight
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              SOC 2 &amp; GDPR aligned
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-violet-400" />
              Open telemetry hooks
            </span>
          </div>
        </div>
      </section>

      <footer className="flex flex-col gap-4 border-t border-slate-800 pt-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>&copy; {new Date().getFullYear()} Agentic Labs. All rights reserved.</span>
        <nav className="flex flex-wrap gap-4">
          <Link href="#privacy" className="transition hover:text-cyan-200">
            Privacy
          </Link>
          <Link href="#terms" className="transition hover:text-cyan-200">
            Terms
          </Link>
          <Link href="#security" className="transition hover:text-cyan-200">
            Security
          </Link>
        </nav>
      </footer>
    </main>
  );
}
