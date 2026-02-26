import { ArrowRight, BarChart3, Brain, CheckCircle, Globe, Lock, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Nav */}
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">PulseAI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <div className="flex items-center gap-3">
            <button className="text-sm text-gray-400 hover:text-white transition-colors">Log in</button>
            <button className="bg-violet-600 hover:bg-violet-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors">
              Start free trial
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-violet-950/60 border border-violet-800/50 text-violet-300 text-sm px-4 py-2 rounded-full mb-8">
          <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse"></span>
          Now with GPT-4o intelligence
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
          Analytics that{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            think for you
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          PulseAI connects to all your data sources, surfaces what matters, and
          tells you exactly why — in plain English. No dashboards required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-colors">
            Get started free <ArrowRight className="w-5 h-5" />
          </button>
          <button className="border border-gray-700 hover:border-gray-600 text-gray-300 px-8 py-4 rounded-xl font-semibold text-lg transition-colors">
            Watch demo
          </button>
        </div>
        <p className="text-sm text-gray-500 mt-5">No credit card required · 14-day free trial</p>

        {/* Mock dashboard */}
        <div className="mt-16 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent z-10 pointer-events-none" style={{top:'60%'}} />
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-left shadow-2xl shadow-violet-950/20">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="text-gray-500 text-xs ml-4">PulseAI Dashboard — Q1 2026</span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { label: "Revenue", value: "$248K", change: "+18%", up: true },
                { label: "Active Users", value: "12,430", change: "+34%", up: true },
                { label: "Churn Rate", value: "1.2%", change: "-0.4%", up: false },
              ].map((stat) => (
                <div key={stat.label} className="bg-gray-800/60 rounded-xl p-4">
                  <p className="text-gray-400 text-xs mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-xs mt-1 ${stat.up ? "text-emerald-400" : "text-red-400"}`}>
                    {stat.change} vs last month
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-gray-800/40 rounded-xl p-4 border border-violet-800/30">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-violet-600/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Brain className="w-4 h-4 text-violet-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-violet-300 mb-1">AI Insight</p>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Revenue spike on Feb 14 (+$42K) correlates with your email campaign to lapsed users. 
                    <span className="text-violet-300"> Recommend scheduling a follow-up campaign for March 7.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos */}
      <section className="border-y border-gray-800 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-gray-500 text-sm mb-8">Trusted by teams at</p>
          <div className="flex flex-wrap justify-center gap-10 text-gray-600 font-semibold text-lg">
            {["Vercel", "Linear", "Notion", "Loom", "Figma", "Stripe"].map((c) => (
              <span key={c} className="hover:text-gray-400 transition-colors">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Everything your team needs</h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Connect your data in minutes. Insights in seconds.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: <Brain className="w-6 h-6" />,
              title: "Natural language queries",
              desc: "Ask any question about your data in plain English. No SQL required.",
              color: "violet",
            },
            {
              icon: <BarChart3 className="w-6 h-6" />,
              title: "Auto-generated reports",
              desc: "Weekly business reviews, board decks, and exec summaries — generated automatically.",
              color: "cyan",
            },
            {
              icon: <Zap className="w-6 h-6" />,
              title: "Anomaly detection",
              desc: "Know the moment something changes — before your boss asks about it.",
              color: "emerald",
            },
            {
              icon: <Globe className="w-6 h-6" />,
              title: "200+ integrations",
              desc: "Salesforce, Stripe, HubSpot, Postgres, BigQuery — all connected in one click.",
              color: "orange",
            },
            {
              icon: <Lock className="w-6 h-6" />,
              title: "Enterprise-grade security",
              desc: "SOC 2 Type II, GDPR compliant. Your data never leaves your cloud.",
              color: "red",
            },
            {
              icon: <CheckCircle className="w-6 h-6" />,
              title: "No-code setup",
              desc: "Live in 10 minutes. No data engineering team required.",
              color: "yellow",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors"
            >
              <div className={`w-12 h-12 rounded-xl bg-${f.color}-950/50 border border-${f.color}-800/40 flex items-center justify-center mb-4 text-${f.color}-400`}>
                {f.icon}
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-900 border-y border-gray-800 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10K+", label: "Teams using PulseAI" },
              { value: "200+", label: "Data integrations" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "4 min", label: "Avg. time to first insight" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-bold text-white mb-2">{s.value}</p>
                <p className="text-gray-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Simple pricing</h2>
          <p className="text-gray-400 text-lg">Start free. Scale as you grow.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              name: "Starter",
              price: "$0",
              period: "/mo",
              desc: "For individuals and small teams",
              features: ["Up to 3 data sources", "10K events/mo", "7-day history", "Email support"],
              cta: "Start free",
              highlight: false,
            },
            {
              name: "Growth",
              price: "$79",
              period: "/mo",
              desc: "For growing teams",
              features: ["Unlimited data sources", "5M events/mo", "1-year history", "AI insights", "Slack alerts", "Priority support"],
              cta: "Start free trial",
              highlight: true,
            },
            {
              name: "Enterprise",
              price: "Custom",
              period: "",
              desc: "For large organizations",
              features: ["Everything in Growth", "SOC 2 / HIPAA", "SSO & SAML", "Custom SLA", "Dedicated CSM"],
              cta: "Contact sales",
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.highlight
                  ? "bg-violet-950/30 border-violet-600/50 shadow-lg shadow-violet-950/20 relative"
                  : "bg-gray-900 border-gray-800"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-violet-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Most popular
                  </span>
                </div>
              )}
              <p className="text-gray-400 text-sm mb-1">{plan.name}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-gray-400 text-sm">{plan.period}</span>
              </div>
              <p className="text-gray-500 text-sm mb-6">{plan.desc}</p>
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-colors ${
                  plan.highlight
                    ? "bg-violet-600 hover:bg-violet-500 text-white"
                    : "border border-gray-700 hover:border-gray-600 text-gray-300"
                }`}
              >
                {plan.cta}
              </button>
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-gradient-to-br from-violet-950/50 to-gray-900 border border-violet-800/30 rounded-3xl p-16">
          <h2 className="text-4xl font-bold mb-4">Ready to see it in action?</h2>
          <p className="text-gray-400 text-lg mb-8">
            Join 10,000+ teams who've replaced their static dashboards with living intelligence.
          </p>
          <button className="bg-violet-600 hover:bg-violet-500 text-white px-10 py-4 rounded-xl font-semibold text-lg flex items-center gap-2 mx-auto transition-colors">
            Start your free trial <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-sm text-gray-500 mt-4">14 days free · No credit card · Cancel anytime</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-violet-600 rounded flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm">PulseAI</span>
          </div>
          <p className="text-gray-500 text-sm">© 2026 PulseAI Inc. Built with Next.js + Tailwind.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
