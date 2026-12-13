"use client";

import React, { useState, useEffect } from "react";

type ScenarioKey = "zillow" | "seller" | "reactivation";

interface Step {
  time: string;
  title: string;
  detail: string;
}

const SCENARIOS: Record<
  ScenarioKey,
  { label: string; badge: string; summary: string; steps: Step[] }
> = {
  zillow: {
    label: "Zillow Buyer Inquiry",
    badge: "Portal Speed-to-Lead",
    summary:
      "Buyer requests a tour on 412 Oakridge Dr via Zillow. AI engages via SMS, confirms pre-approval, and books the showing.",
    steps: [
      {
        time: "0:00s",
        title: "Inquiry Received",
        detail: "Sarah M. requests a tour on 412 Oakridge Dr via Zillow Premier Agent webhook.",
      },
      {
        time: "0:18s",
        title: "AI SMS Sent",
        detail:
          '"Hey Sarah, saw you requested info on 412 Oakridge Dr! Are you hoping to tour it this week, or just browsing the area right now?"',
      },
      {
        time: "1:45m",
        title: "Buyer Qualification",
        detail:
          "Sarah confirms she is pre-approved up to $525k and wants to see the home Saturday morning.",
      },
      {
        time: "2:00m",
        title: "CRM Synced",
        detail:
          "Contact created in Follow Up Boss with tags Hot-Buyer, Pre-Approved, and full SMS transcript.",
      },
      {
        time: "2:30m",
        title: "Showing Booked",
        detail:
          "Saturday 10:00 AM tour booked via round-robin on the assigned agent's calendar with automated SMS reminders.",
      },
    ],
  },
  seller: {
    label: "Home Valuation Seller Lead",
    badge: "Listing Capture",
    summary:
      "Homeowner submits an address on a Facebook home valuation ad. AI qualifies selling timeline and schedules a CMA consult.",
    steps: [
      {
        time: "0:00s",
        title: "Valuation Form Submitted",
        detail: "David R. submits 118 Pinehurst Ct on Facebook Home Value funnel.",
      },
      {
        time: "0:14s",
        title: "AI SMS & Email Sent",
        detail:
          '"Hi David, pulling recent comps for 118 Pinehurst Ct now. Are you thinking about selling in the next 3–6 months, or just keeping tabs on equity?"',
      },
      {
        time: "1:20m",
        title: "Seller Qualification",
        detail:
          "David replies he is relocating in 60 days and has completed a recent kitchen remodel.",
      },
      {
        time: "1:50m",
        title: "CRM Updated",
        detail:
          "Lead tagged Potential-Listing in CRM and assigned to the team's listing specialist.",
      },
      {
        time: "2:15m",
        title: "CMA Consult Booked",
        detail:
          "15-minute phone valuation review booked for Tuesday at 4:30 PM.",
      },
    ],
  },
  reactivation: {
    label: "Dead-Lead Reactivation",
    badge: "Database Sprint",
    summary:
      "AI reaches out to a 90-day-old cold lead sitting unworked in the CRM and converts them into an active weekend buyer.",
    steps: [
      {
        time: "Day 1",
        title: "Dormant Lead Triggered",
        detail: "112-day-old IDX inquiry (Marcus T.) queued from cold CRM pond.",
      },
      {
        time: "0:05s",
        title: "Conversational Check-In",
        detail:
          '"Hey Marcus, quick check-in—are you still looking around South Charlotte, or did you already find a place?"',
      },
      {
        time: "4:10m",
        title: "Intent Detected",
        detail:
          'Marcus replies: "Still looking! Lease ends next month so getting serious now."',
      },
      {
        time: "4:30m",
        title: "Stage Updated",
        detail:
          "CRM stage moved from Cold to Active-Nurture; buyer criteria updated.",
      },
      {
        time: "5:00m",
        title: "Buyer Consult Scheduled",
        detail:
          "Buyer strategy call booked with an agent and instant Slack/SMS alert sent.",
      },
    ],
  },
};

export default function SpeedToLeadDemo() {
  const [activeTab, setActiveTab] = useState<ScenarioKey>("zillow");
  const [visibleSteps, setVisibleSteps] = useState<number>(1);

  const scenario = SCENARIOS[activeTab];

  useEffect(() => {
    setVisibleSteps(1);
    const interval = setInterval(() => {
      setVisibleSteps((prev) => {
        if (prev >= scenario.steps.length) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 850);

    return () => clearInterval(interval);
  }, [activeTab, scenario.steps.length]);

  const handleReplay = () => {
    setVisibleSteps(1);
    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      setVisibleSteps(current);
      if (current >= scenario.steps.length) {
        clearInterval(interval);
      }
    }, 850);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 md:p-8 shadow-2xl">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-800 pb-5">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => {
          const isActive = activeTab === key;
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "bg-emerald-500 text-zinc-950 font-semibold"
                  : "bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800 hover:text-white"
              }`}
            >
              {SCENARIOS[key].label}
            </button>
          );
        })}
      </div>

      {/* Scenario Header */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            {scenario.badge} • Browser Simulation
          </span>
          <p className="mt-2 text-sm text-zinc-300">{scenario.summary}</p>
        </div>
        <button
          onClick={handleReplay}
          className="shrink-0 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-medium text-zinc-200 hover:border-emerald-500/50 hover:text-white transition"
        >
          ↻ Replay Flow
        </button>
      </div>

      {/* Steps Timeline */}
      <div className="mt-6 space-y-3">
        {scenario.steps.map((step, index) => {
          const isRevealed = index < visibleSteps;
          return (
            <div
              key={step.title}
              className={`flex items-start gap-4 rounded-xl border p-4 transition-all duration-300 ${
                isRevealed
                  ? "border-zinc-700/80 bg-zinc-950/90 opacity-100"
                  : "border-zinc-800/40 bg-zinc-950/30 opacity-40"
              }`}
            >
              <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-xs font-bold text-emerald-400 border border-emerald-500/30">
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-white">
                    {step.title}
                  </h4>
                  <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs text-emerald-400">
                    {isRevealed ? step.time : "Queued"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{step.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
