import { ChevronDown, Leaf } from "lucide-react"
import { useState } from "react"
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const donut = [
  { name: "Current Emissions", value: 7738, color: "#0f172a" },
  { name: "Projected Sink", value: 4820, color: "#22c55e" },
  { name: "Carbon Gap", value: 2918, color: "#bbf7d0" },
]

const histData = [
  { y: "2021", h: 3200, f: 3400 },
  { y: "2022", h: 3600, f: 4000 },
  { y: "2023", h: 4100, f: 4500 },
  { y: "2024", h: 4400, f: 4820 },
]

export function CarbonSink() {
  const [expanded, setExpanded] = useState(false)
  const [density, setDensity] = useState(420)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            Mine Sites &gt; Sink Estimator
          </p>
          <h1 className="mt-1 text-[32px] font-bold text-[#0F172A]">Carbon Sink Estimator</h1>
          <p className="mt-2 max-w-3xl text-[#64748B]">
            Project the sequestration capacity of reforestation efforts across reclaimed mining
            zones using multi-spectral data indices.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg border border-[#22C55E] px-4 py-2 text-sm font-medium text-[#22C55E] hover:bg-green-50"
          >
            SAVE SIMULATION
          </button>
          <button
            type="button"
            className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
          >
            DOWNLOAD PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-bold text-[#0F172A]">Estimate Absorption Capacity</h2>
          <div className="space-y-4">
            <div>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                Forest Area (hectares)
              </label>
              <input
                type="number"
                defaultValue={450}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                Tree Species
              </label>
              <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option>Mixed (Native)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                Planting Density
              </label>
              <input
                type="range"
                min={0}
                max={1000}
                value={density}
                onChange={(e) => setDensity(Number(e.target.value))}
                className="mt-2 w-full accent-[#22C55E]"
              />
              <p className="mt-1 text-xs text-[#64748B]">Min (Local) — {density}</p>
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                Average Age (years)
              </label>
              <input
                type="number"
                defaultValue={12}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                Region / Biome
              </label>
              <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option>Tropical Rainforest - Western Gha...</option>
              </select>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-green-100 bg-green-50/50 p-3">
              <span className="text-sm font-medium text-[#0F172A]">Reclaimed Mining Land</span>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="accent-[#22C55E]" />
                <span className="text-xs text-[#64748B]">
                  Apply soil correction coefficient (0.82)
                </span>
              </label>
            </div>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#22C55E] py-3 text-sm font-medium text-white hover:bg-green-600"
            >
              <Leaf className="h-5 w-5" />
              Green Calculate
            </button>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="flex w-full items-center justify-between text-left text-xs text-[#64748B]"
            >
              Calculation Logic
              <ChevronDown
                className={`h-4 w-4 transition ${expanded ? "rotate-180" : ""}`}
              />
            </button>
            {expanded && (
              <p className="text-xs leading-relaxed text-[#64748B]">
                Estimates use the Tier-2 IPCC methodology combining local biomass expansion factors.
                Soil organic carbon (SOC) is included for reclaimed lands.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="text-xs font-medium uppercase text-[#64748B]">
                Projected Sequestration
              </span>
              <span className="rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                HIGH ACCURACY PREDICTION
              </span>
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <span className="text-5xl font-bold tabular-nums text-[#0F172A]">4,820</span>
              <span className="mb-2 text-lg font-semibold text-[#64748B]">tCO2e/year</span>
              <span className="mb-2 rounded-md bg-green-50 px-2 py-0.5 text-xs font-semibold text-[#16A34A]">
                +12.4% vs L—YY
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="relative mx-auto h-[180px] w-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donut}
                      dataKey="value"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={2}
                    >
                      {donut.map((e) => (
                        <Cell key={e.name} fill={e.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(v) =>
                        typeof v === "number" ? `${v.toLocaleString()} t` : String(v ?? "")
                      }
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">62%</span>
                  <span className="text-xs text-[#64748B]">offset ratio</span>
                </div>
              </div>
              <div className="flex-1 space-y-2 text-sm">
                {donut.map((d) => (
                  <div key={d.name} className="flex justify-between gap-4">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                      {d.name}
                    </span>
                    <span className="tabular-nums font-semibold text-[#64748B]">
                      {d.value.toLocaleString()} t
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              "MONTHLY REPORT: 401.6 t — Yearly Sequestration",
              "EST NEUTRALITY PLAN: 2031 — Based on Current Growth",
              "OFFSET CREDIT: $144.6k — On Market Now",
            ].map((t) => (
              <div
                key={t}
                className="rounded-xl border border-green-100 bg-white p-4 text-xs text-[#64748B] shadow-sm"
              >
                {t}
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#1C4A2E] p-6 text-white">
            <Leaf className="mb-3 h-8 w-8 text-white" />
            <h3 className="text-lg font-bold">Accelerate Towards Net-Zero</h3>
            <p className="mt-2 text-sm text-white/70">
              Increasing the planting density in the Southeastern Sector by 15% and prioritizing
              fast-growing Eucalyptus species could bridge your Carbon Gap by 2026.
            </p>
            <button
              type="button"
              className="mt-4 rounded-lg border border-white px-4 py-2 text-sm font-medium text-white hover:bg-white/10"
            >
              VIEW AFFORESTATION PLAN
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-[#0F172A]">Historical Sink Performance vs Forecast</h2>
          <div className="flex gap-1 rounded-lg bg-slate-100 p-1 text-xs">
            <span className="rounded-md bg-white px-3 py-1 font-medium shadow-sm">Historical</span>
            <span className="rounded-md px-3 py-1 text-[#64748B]">Forecast</span>
          </div>
        </div>
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={histData}>
              <XAxis dataKey="y" tick={{ fill: "#64748B", fontSize: 12 }} />
              <YAxis tick={{ fill: "#64748B", fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="h" name="Historical" fill="#14532d" radius={[4, 4, 0, 0]} />
              <Bar dataKey="f" name="Forecast" fill="#bbf7d0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
