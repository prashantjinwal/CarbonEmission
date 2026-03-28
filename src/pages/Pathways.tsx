import { Leaf, Plus, Sun, Truck } from "lucide-react"
import { useState } from "react"
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const simData = [
  { year: 2024, baseline: 64, optimized: 62 },
  { year: 2026, baseline: 65.5, optimized: 52 },
  { year: 2028, baseline: 67, optimized: 42 },
  { year: 2030, baseline: 68.5, optimized: 34 },
  { year: 2032, baseline: 70, optimized: 28 },
  { year: 2034, baseline: 71.5, optimized: 22 },
]

const tabs = ["ALL PATHWAYS", "RENEWABLES", "CLEAN TECH", "CARBON CAPTURE", "OFFSETS"] as const

export function Pathways() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("ALL PATHWAYS")
  const [netMode, setNetMode] = useState<"BASELINE" | "OPTIMIZED NETWORK">("OPTIMIZED NETWORK")

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-bold text-[#0F172A]">Neutrality Pathways</h1>
          <p className="mt-1 text-[#64748B]">Strategic decarbonization modeling for the Q4 roadmap.</p>
        </div>
        <div className="text-right">
          <p className="text-xs uppercase text-[#64748B]">Current Trajectory</p>
          <p className="text-2xl font-bold text-[#0F172A]">Net Zero 2042</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                tab === t
                  ? "border-[#22C55E] bg-[#22C55E] text-white"
                  : "border-green-200 text-[#64748B] hover:bg-green-50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <select className="rounded-lg border border-slate-200 px-3 py-2 text-xs text-[#64748B]">
          <option>SORT BY IMPACT: HIGH-LOW ▾</option>
        </select>
      </div>

      <div className="relative pb-14 md:pb-0">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
              HIGH IMPACT
            </span>
            <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-50">
              <Sun className="h-6 w-6 text-[#22C55E]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0F172A]">On-Site Solar Array</h3>
            <p className="mt-2 text-sm text-[#64748B]">
              Implementing 50MW photovoltaic installation across decommissioned tailing ponds.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="font-semibold text-[#16A34A]">REDUCTION: -12.4k tCO2e</span>
              <span className="text-[#64748B]">EST COST: $4.2M</span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-[#64748B]">
                <span>FEASIBILITY</span>
                <span>80%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-green-50">
                <div className="h-full w-[80%] rounded-full bg-[#22C55E]" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#64748B]">
              10-24 Months ·{" "}
              <button type="button" className="font-semibold text-[#22C55E] hover:underline">
                SIMULATION DETAILS
              </button>
            </p>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#3B82F6]">
              OPERATIONAL
            </span>
            <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
              <Truck className="h-6 w-6 text-[#3B82F6]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0F172A]">Fleet Electrification</h3>
            <p className="mt-2 text-sm text-[#64748B]">
              Transitioning heavy transport and excavation fleet to zero-emission battery electric
              vehicles.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="font-semibold text-[#16A34A]">REDUCTION: -8.1k tCO2e</span>
              <span className="text-[#64748B]">EST COST: $12.8M</span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-[#64748B]">
                <span>FEASIBILITY</span>
                <span>62%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-green-50">
                <div className="h-full w-[62%] rounded-full bg-[#22C55E]" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#64748B]">
              4-5 Years ·{" "}
              <button type="button" className="font-semibold text-[#22C55E] hover:underline">
                SIMULATION DETAILS
              </button>
            </p>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <span className="inline-block rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-[#F59E0B]">
              IMMEDIATE
            </span>
            <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50">
              <Leaf className="h-6 w-6 text-[#F59E0B]" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0F172A]">VCM Credits (Gold Standard)</h3>
            <p className="mt-2 text-sm text-[#64748B]">
              Strategic purchasing of high-quality reforestation credits to offset Scope 3 emissions.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <span className="font-semibold text-[#16A34A]">REDUCTION: -15.6k tCO2e</span>
              <span className="text-[#64748B]">EST COST: $2.1M/yr</span>
            </div>
            <div className="mt-4">
              <div className="mb-1 flex justify-between text-xs text-[#64748B]">
                <span>FEASIBILITY</span>
                <span>0%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-green-50">
                <div className="h-full w-[2%] rounded-full bg-[#22C55E]" />
              </div>
            </div>
            <p className="mt-4 text-xs text-[#64748B]">
              Immediate ·{" "}
              <button type="button" className="font-semibold text-[#22C55E] hover:underline">
                SIMULATION DETAILS
              </button>
            </p>
          </div>
        </div>

        <button
          type="button"
          className="absolute bottom-0 right-0 flex h-11 w-11 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg hover:bg-green-600 md:bottom-6 md:right-6"
          aria-label="Add pathway"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
        <div className="mb-2 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">Real-Time Impact Simulator</h2>
            <p className="text-sm text-[#64748B]">
              Projected emissions curve vs baseline trajectory (2024-2050)
            </p>
          </div>
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs font-semibold">
            {(["BASELINE", "OPTIMIZED NETWORK"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setNetMode(m)}
                className={`rounded-md px-3 py-1 ${
                  netMode === m ? "bg-white text-[#0F172A] shadow-sm" : "text-[#64748B]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={simData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="year"
                tick={{ fill: "#64748B", fontSize: 11 }}
                tickFormatter={(v) => (v === 2034 ? `${v} (TARGET)` : String(v))}
              />
              <YAxis tick={{ fill: "#64748B", fontSize: 11 }} unit="k" domain={[15, 75]} />
              <Tooltip
                formatter={(value, name) => {
                  const n = typeof value === "number" ? value : Number(value)
                  if (name === "Optimized")
                    return [`${n}k tCO2e — 46% vs Baseline`, "Optimized"]
                  return [`${n}k tCO2e`, String(name)]
                }}
              />
              <Area
                type="monotone"
                dataKey="optimized"
                stroke="none"
                fill="#22c55e"
                fillOpacity={0.18}
                name="Optimized trajectory"
              />
              <Line
                type="monotone"
                dataKey="baseline"
                stroke="#334155"
                strokeWidth={2}
                dot={false}
                name="Baseline"
                strokeOpacity={netMode === "OPTIMIZED NETWORK" ? 0.35 : 1}
              />
              <Line
                type="monotone"
                dataKey="optimized"
                stroke="#16a34a"
                strokeWidth={2}
                dot={false}
                name="Optimized"
                strokeOpacity={netMode === "BASELINE" ? 0.35 : 1}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { t: "NEUTRALITY GOAL", v: "2042", s: "~8 Years Early", sc: "text-[#16A34A]" },
            { t: "TOTAL REDUCTION", v: "82%", s: "Cumulative by 2040", sc: "text-[#64748B]" },
            { t: "CAPEX REQ", v: "$19.1M", s: "Projected Investment", sc: "text-[#64748B]" },
            { t: "ESG RATING", v: "AAA+", s: "Compliance Ready", sc: "text-[#16A34A]" },
          ].map((c) => (
            <div key={c.t} className="rounded-xl border border-green-100 bg-green-50/50 p-4">
              <p className="text-[10px] font-semibold uppercase text-[#64748B]">{c.t}</p>
              <p className="mt-1 text-xl font-bold text-[#0F172A]">{c.v}</p>
              <p className={`mt-1 text-xs ${c.sc}`}>{c.s}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
