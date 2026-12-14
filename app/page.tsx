"use client";

import React, { useState } from "react";
import Image from "next/image";
import SpeedToLeadDemo from "../components/SpeedToLeadDemo";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [consentAgreed, setConsentAgreed] = useState(false);
  const [consentError, setConsentError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consentAgreed) {
      setConsentError(true);
      return;
    }

    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", "2d530204-1d17-498c-bb7b-567a5d7e42f2");
    formData.append("subject", "New Real Estate Strategy Call Inquiry — Sentry");

        const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    setSubmitting(false);
    if (response.ok) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            <span className="text-base font-bold tracking-tight text-white">
              Sentry Automation Partners
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-zinc-400 md:flex">
            <a href="#system" className="hover:text-white transition">
              System
            </a>
            <a href="#demo" className="hover:text-white transition">
              Live Demo
            </a>
            <a href="#pricing" className="hover:text-white transition">
              Pricing
            </a>
            <a href="#security" className="hover:text-white transition">
              Compliance
            </a>
            <a href="#founders" className="hover:text-white transition">
              Founders
            </a>
            <a href="#faq" className="hover:text-white transition">
              FAQ
            </a>
          </nav>

          <a
            href="#book"
            className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
          >
            Book Strategy Call
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-6 pt-20 pb-16 md:pt-28 md:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-400">
              AI Speed-to-Lead for Real Estate Teams & Brokerages
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl leading-[1.1]">
              Respond to every Zillow, IDX, and ad lead in{" "}
              <span className="text-emerald-400">under 60 seconds</span> — and
              book the showing automatically.
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              Sentry Automation Partners installs a plug-and-play AI response and
              follow-up system into your existing real estate CRM. We engage
              every buyer and seller inquiry in seconds, qualify their timeline
              and financing, and book appointments straight onto your
              agents&apos; calendars.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#book"
                className="rounded-lg bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/10"
              >
                Book a Strategy Call
              </a>
              <a
                href="#demo"
                className="rounded-lg border border-zinc-700 bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-200 hover:border-zinc-500 hover:text-white transition"
              >
                Test the Live Demo
              </a>
            </div>
          </div>

          {/* Visual Timeline Bar */}
          <div className="mt-14 grid grid-cols-2 gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:grid-cols-4">
            {[
              { time: "0:15s", label: "Instant SMS & Email Reply" },
              { time: "1:30m", label: "AI Qualification" },
              { time: "3:00m", label: "CRM Sync & Agent Alert" },
              { time: "5:00m", label: "Showing Booked" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800/80 bg-zinc-950/80 p-4"
              >
                <div className="font-mono text-sm font-bold text-emerald-400">
                  {item.time}
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-200">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 1: Where Real Estate Leads Die */}
        <section className="border-t border-zinc-900 bg-zinc-900/30 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Where Leads Get Lost
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Three ways your ad and portal spend leaks commission.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-lg font-semibold text-white">
                  1. The 5-Minute Dead Zone
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Online buyers submit inquiries on Zillow, Realtor.com, and
                  Facebook Ads to three agents at once. If your team takes 30
                  minutes to call back, the first agent who texted already
                  locked in the showing.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-lg font-semibold text-white">
                  2. Disconnected CRMs & Slow Handoffs
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  When portal leads, website forms, and agent calendars
                  don&apos;t sync automatically, hot inquiries sit unassigned in
                  Follow Up Boss or kvCORE while agents are out in the field.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-lg font-semibold text-white">
                  3. Unvetted AI That Risks Compliance
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Generic chatbots hallucinate property details, give
                  unauthorized lending advice, or cross Fair Housing lines—putting
                  your brokerage license and brand reputation at risk.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: The Productized System */}
        <section id="system" className="border-t border-zinc-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              What We Install
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              One purpose-built engine for high-volume real estate teams.
            </h2>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="text-sm font-mono text-emerald-400">01</div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  Instant Speed-to-Lead (&lt;60s)
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Every inbound buyer, seller, and home valuation lead receives
                  a personalized, human-sounding SMS and email within
                  seconds—24/7, including nights and weekends.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="text-sm font-mono text-emerald-400">02</div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  Smart Buyer & Seller Qualification
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Our AI naturally uncovers move timelines, pre-approval status,
                  target neighborhoods, and price ranges before routing hot
                  prospects to your agents.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <div className="text-sm font-mono text-emerald-400">03</div>
                <h3 className="mt-2 text-lg font-semibold text-white">
                  Direct Calendar Booking & CRM Sync
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Qualified leads book directly onto your agents&apos; calendars
                  via round-robin rules while every note, tag, and transcript
                  logs automatically inside your CRM.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Simulated Demo */}
        <section
          id="demo"
          className="border-t border-zinc-900 bg-zinc-900/30 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Interactive Demo
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                See how a lead goes from portal click to booked showing.
              </h2>
            </div>

            <SpeedToLeadDemo />
          </div>
        </section>

        {/* Section 4: Clear Productized Pricing */}
        <section id="pricing" className="border-t border-zinc-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Productized Scopes
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Simple scopes. Fast launch.
            </h2>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {/* Offer 1: Entry Wedge */}
              <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8">
                <div>
                  <span className="inline-block rounded-full border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300">
                    Entry Wedge • One-Time Pilot
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-white">
                    Dead-Lead Reactivation Sprint
                  </h3>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white">
                      $1,000
                    </span>
                    <span className="text-sm text-zinc-400">
                      one-time (100% credited toward full setup)
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-zinc-400">
                    Teams sitting on 500+ unworked CRM leads who want booked
                    appointments before committing to a monthly retainer.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    <li>• Import &amp; clean up to 2,000 dormant buyer/seller leads</li>
                    <li>• 14-day conversational AI SMS reactivation campaign</li>
                    <li>• Direct calendar booking for re-engaged prospects</li>
                    <li>• Full transcript sync back into your CRM</li>
                    <li>• Live in 5 business days</li>
                  </ul>
                </div>

                <a
                  href="#book"
                  className="mt-8 block rounded-lg border border-zinc-700 bg-zinc-800 py-3 text-center text-sm font-semibold text-white hover:border-emerald-500/50 transition"
                >
                  Launch a Reactivation Sprint
                </a>
              </div>

              {/* Offer 2: Core System */}
              <div className="flex flex-col justify-between rounded-2xl border-2 border-emerald-500/60 bg-zinc-900/70 p-8 shadow-xl shadow-emerald-500/5">
                <div>
                  <span className="inline-block rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
                    Core System
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-white">
                    The 60-Second Showing Engine
                  </h3>
                  <div className="mt-4 flex flex-wrap items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white">
                      $2,500
                    </span>
                    <span className="text-sm text-zinc-400">setup +</span>
                    <span className="text-3xl font-extrabold text-emerald-400">
                      $1,500
                    </span>
                    <span className="text-sm text-zinc-400">/mo</span>
                  </div>
                  <p className="mt-4 text-sm text-zinc-400">
                    Multi-agent teams and brokerages buying portal or ad leads
                    that want automated sub-60-second conversion.
                  </p>

                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    <li>• Instant SMS &amp; email response across Zillow, IDX, Meta &amp; Google leads</li>
                    <li>• Custom buyer &amp; seller AI qualification flows</li>
                    <li>• Two-way sync with Follow Up Boss, GoHighLevel, kvCORE, or Sierra Interactive</li>
                    <li>• Automated agent round-robin routing &amp; calendar booking</li>
                    <li>• 90-day long-term nurture for unready prospects</li>
                    <li>• Weekly prompt tuning, monitoring &amp; live in 7–10 days</li>
                  </ul>
                </div>

                <a
                  href="#book"
                  className="mt-8 block rounded-lg bg-emerald-500 py-3 text-center text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition"
                >
                  Book a Strategy Call
                </a>
              </div>
            </div>

            {/* Founding Client Offer & Guarantee */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h4 className="text-sm font-bold text-emerald-400">
                  Founding Team Offer (3 Spots Available)
                </h4>
                <p className="mt-2 text-sm text-zinc-300">
                  Get <strong className="text-white">30% off</strong> setup and
                  your first 3 months in exchange for an approved case study and
                  testimonial once results are delivered.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                <h4 className="text-sm font-bold text-emerald-400">
                  30-Day Booked-Appointment Guarantee
                </h4>
                <p className="mt-2 text-sm text-zinc-300">
                  We agree in writing on a 30-day booked-appointment target
                  before launch. If we miss it, we continue running and
                  optimizing your system at{" "}
                  <strong className="text-white">no monthly fee</strong> until
                  it is met.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Real Estate Compliance & Security Center */}
        <section
          id="security"
          className="border-t border-zinc-900 bg-zinc-900/30 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Security &amp; Compliance
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built with guardrails designed to protect your brokerage.
            </h2>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Fair Housing & Messaging Guardrails",
                  desc: "Prompt boundaries are designed to block steering, discriminatory phrasing, or unauthorized legal and lending advice, with human escalation as a backstop.",
                },
                {
                  title: "Built for TCPA & A2P 10DLC Requirements",
                  desc: "Built-in opt-in checks, quiet-hour sending windows, and instant STOP-keyword opt-out handling.",
                },
                {
                  title: "Least-Privilege CRM Access",
                  desc: "Role-based API keys scoped strictly to the pipelines and webhooks required for lead routing.",
                },
                {
                  title: "Human Escalation Triggers",
                  desc: "Sensitive questions, angry leads, or complex negotiations immediately pause AI and alert an agent.",
                },
                {
                  title: "Zero Data Selling",
                  desc: "Your database, transcripts, and client records remain 100% yours and are never used to train outside models.",
                },
                {
                  title: "Transparent Standards",
                  desc: "We enforce strict internal review workflows on every deployment and do not claim third-party SOC 2 certifications.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-6"
                >
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 6: Meet the Founders */}
        <section id="founders" className="border-t border-zinc-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Direct founder execution on every deployment.
            </h2>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <Image
                  src="/gavin.jpg"
                  alt="Gavin Eubanks, Co-Founder and CTO"
                  width={640}
                  height={800}
                  className="mb-4 aspect-[4/5] w-40 rounded-xl border border-zinc-700 object-cover"
                />
                <h3 className="text-xl font-bold text-white">Gavin Eubanks</h3>
                <p className="text-sm font-medium text-emerald-400">
                  Co-Founder &amp; Chief Technology Officer
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Leads system architecture, CRM integrations, AI guardrail
                  engineering, and data security. Brings hands-on technical
                  discipline as an Information Technology Specialist (25B) in
                  the U.S. Army Reserve with background in IT systems, Python
                  development, and cybersecurity practices.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                <Image
                  src="/jacob.jpg"
                  alt="Jacob Frank, Co-Founder and CGO"
                  width={640}
                  height={800}
                  className="mb-4 aspect-[4/5] w-40 rounded-xl border border-zinc-700 object-cover"
                />
                <h3 className="text-xl font-bold text-white">Jacob Frank</h3>
                <p className="text-sm font-medium text-emerald-400">
                  Co-Founder &amp; Chief Growth Officer
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Leads real estate client strategy, onboarding, script
                  optimization, and conversion tracking. Works directly with
                  team leaders and managing brokers to eliminate response
                  bottlenecks and turn ad spend into predictable closings.
                </p>
              </div>
            </div>

            <p className="mt-6 text-xs text-zinc-500">
              Note: Sentry Automation Partners operates independently and has
              no official tie or endorsement from any military branch or federal
              agency.
            </p>
          </div>
        </section>

        {/* Section 7: FAQ */}
        <section
          id="faq"
          className="border-t border-zinc-900 bg-zinc-900/30 py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              FAQ
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Questions real estate leaders ask.
            </h2>

            <div className="mt-10 space-y-6">
              {[
                {
                  q: "Which CRMs do you connect with?",
                  a: "We plug directly into Follow Up Boss, GoHighLevel, kvCORE, and Sierra Interactive, plus any portal or ad source that sends email alerts or webhooks.",
                },
                {
                  q: "Will replies sound robotic to buyers?",
                  a: "No. We tune the assistant to your local market and team voice so texts read like a sharp inside sales agent messaging from their phone.",
                },
                {
                  q: "What if a lead asks a specific property question?",
                  a: "If an answer is outside your approved listing knowledge base, the assistant alerts the assigned agent right away for a smooth human takeover.",
                },
                {
                  q: "Do you manage our paid ads?",
                  a: "No. We focus strictly on converting the leads you already buy from portals, IDX sites, or ad partners.",
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="rounded-xl border border-zinc-800 bg-zinc-950 p-6"
                >
                  <h3 className="text-base font-semibold text-white">
                    {item.q}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 8: Strategy Call Form */}
        <section id="book" className="border-t border-zinc-900 py-20">
          <div className="mx-auto max-w-2xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Get Started
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Book your strategy call.
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Share a few details about your team and lead flow so we can
              confirm fit.
            </p>
            {submitted ? (
              <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-sm text-emerald-300">
                Inquiry received! Our team will reach out shortly to confirm
                your call time.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300">
                      Full Name
                    </label>
                    <input
                      name="name"
                      required
                      type="text"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-300">
                      Work Email
                    </label>
                    <input
                      name="email"
                      required
                      type="email"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-zinc-300">
                      Team or Brokerage
                    </label>
                    <input
                      name="company"
                      required
                      type="text"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-300">
                      Primary CRM
                    </label>
                    <select
                      name="crm"
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    >
                      <option>Follow Up Boss</option>
                      <option>GoHighLevel</option>
                      <option>kvCORE</option>
                      <option>Sierra Interactive</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-300">
                    Monthly Inbound Leads
                  </label>
                  <select
                    name="lead_volume"
                    className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option>Under 50</option>
                    <option>50 – 150</option>
                    <option>150 – 500</option>
                    <option>500+</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-zinc-400">
                    <input
                      name="contact_consent"
                      type="checkbox"
                      value="yes"
                      required
                      checked={consentAgreed}
                      onChange={(e) => {
                        setConsentAgreed(e.target.checked);
                        setConsentError(false);
                      }}
                      onInvalid={() => setConsentError(true)}
                      aria-describedby={
                        consentError ? "consent-error" : undefined
                      }
                      className="mt-0.5 h-4 w-4 shrink-0 accent-emerald-500"
                    />
                    <span>
                      I agree to be contacted by Sentry Automation Partners by
                      email, phone, or text about this inquiry. Message and data
                      rates may apply. Reply STOP to opt out.
                    </span>
                  </label>
                  {consentError && (
                    <p
                      id="consent-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      Please confirm you agree to be contacted.
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-emerald-500 py-3 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 transition disabled:opacity-50"
                >
                  {submitting ? "Sending..." : "Check Availability & Book Call"}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Section 9: Contact */}
        <section className="border-t border-zinc-900 bg-zinc-900/30 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Reach out directly.
            </h2>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-base font-semibold text-white">Email</h3>
                <div className="mt-3 space-y-2 text-sm text-zinc-400">
                  <a
                    href="mailto:gavin.eubanks@sentryautomationpartners.com"
                    className="block break-all hover:text-emerald-400"
                  >
                    gavin.eubanks@sentryautomationpartners.com
                  </a>
                  <a
                    href="mailto:jacob.frank@sentryautomationpartners.com"
                    className="block break-all hover:text-emerald-400"
                  >
                    jacob.frank@sentryautomationpartners.com
                  </a>
                </div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-base font-semibold text-white">Phone</h3>
                <a
                  href="tel:7046502507"
                  className="mt-3 block text-sm text-zinc-400 hover:text-emerald-400"
                >
                  704-650-2507
                </a>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  Scheduled by appointment via strategy call.
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-base font-semibold text-white">Hours</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  7 days a week, 9:00 AM to 6:00 PM ET
                </p>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-6">
                <h3 className="text-base font-semibold text-white">Location</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  North Carolina, United States. Serving teams nationwide.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>


      {/* Footer */}
      <footer className="border-t border-zinc-900 py-10 text-center text-xs text-zinc-500">
        <p className="font-semibold text-zinc-300">
          Sentry Automation Partners
        </p>
        <p className="mt-1">
          North Carolina • Serving Real Estate Teams Nationwide • 704-650-2507
        </p>
        <p className="mt-1">
          gavin.eubanks@sentryautomationpartners.com •
          jacob.frank@sentryautomationpartners.com
        </p>
      </footer>
    </div>
  );
}
