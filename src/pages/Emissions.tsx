import { Bot, Calendar, CloudUpload } from "lucide-react"
import { useState } from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const areaData = [
  { m: "May", v: 920 },
  { m: "Jun", v: 880 },
  { m: "Jul", v: 1010 },
  { m: "Aug", v: 990 },
  { m: "Sep", v: 1040 },
  { m: "Oct", v: 1063 },
]

const logs = [
  {
    date: "2023-10-24",
    sector: "Energy",
    activity: "Diesel Gen Set #4",
    qty: "1,280 L",
    ghg: "3.22",
  },
  {
    date: "2023-10-23",
    sector: "Logistics",
    activity: "Employee Commute",
    qty: "450 km",
    ghg: "0.84",
  },
  {
    date: "2023-10-23",
    sector: "Industrial",
    activity: "Steel Forging Units",
    qty: "850 RT",
    ghg: "112.4",
  },
]

export function Emissions() {
  const [mode, setMode] = useState<"LINE" | "AREA">("AREA")

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-green-100 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#0F172A]"
          >
            <Calendar className="h-4 w-4 text-[#64748B]" />
            Oct 01, 2023 – Oct 31, 2023
          </button>
          <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
            <option>All Sectors (8)</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-lg border border-[#22C55E] px-4 py-2 text-sm font-medium text-[#22C55E] hover:bg-green-50"
          >
            EXPORT CSV
          </button>
          <button
            type="button"
            className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
          >
            NEW ENTRY
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-[#0F172A]">Bulk Emission Upload</h3>
              <div className="mt-4 flex h-32 flex-col items-center justify-center rounded-xl border-2 border-dashed border-green-300 bg-green-50/50">
                <CloudUpload className="mb-2 h-8 w-8 text-[#22C55E]" />
                <p className="px-4 text-center text-xs text-[#64748B]">
                  Drag and drop your spreadsheet here or browse to upload .csv or .xlsx files
                </p>
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-lg border border-[#22C55E] py-2 text-sm font-medium text-[#22C55E] hover:bg-green-50"
              >
                SELECT FILES
              </button>
            </div>
            <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
              <span className="absolute right-4 top-4 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
                REACTIVE CALCULATION
              </span>
              <h3 className="font-bold text-[#0F172A]">Manual Emission Entry</h3>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                    Activity Type
                  </label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm">
                    <option>Diesel Generator - Primary</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                    Sector
                  </label>
                  <select className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm">
                    <option>Energy Generation</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                      Quantity
                    </label>
                    <input
                      className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm tabular-nums"
                      defaultValue="0.00"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-[#64748B]">
                      Unit
                    </label>
                    <select className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-sm">
                      <option>Litres (L)</option>
                    </select>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#22C55E]">EST 12.6tCO2e</p>
                <button
                  type="button"
                  className="w-full rounded-lg bg-[#22C55E] py-2.5 text-sm font-medium text-white hover:bg-green-600"
                >
                  CALCULATE & ADD
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-bold text-[#0F172A]">Emission Trend (tCO2e)</h3>
              <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
                {(["LINE", "AREA"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-md px-3 py-1 text-xs font-medium ${
                      mode === m
                        ? "bg-white text-[#0F172A] shadow-sm"
                        : "text-[#64748B]"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                {mode === "AREA" ? (
                  <AreaChart data={areaData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                    <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#64748B" }} />
                    <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="v"
                      stroke="#14532d"
                      fill="#22c55e"
                      fillOpacity={0.25}
                    />
                  </AreaChart>
                ) : (
                  <LineChart data={areaData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                    <XAxis dataKey="m" tick={{ fontSize: 12, fill: "#64748B" }} />
                    <YAxis tick={{ fontSize: 12, fill: "#64748B" }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke="#14532d"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-[#0F172A]">Recent Logs</h3>
              <span className="text-xs text-[#64748B]">SORT BY: Date ▾</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-green-100 text-[10px] uppercase text-[#64748B]">
                    <th className="pb-2 pr-4">Date</th>
                    <th className="pb-2 pr-4">Sector</th>
                    <th className="pb-2 pr-4">Activity</th>
                    <th className="pb-2 pr-4">Quantity</th>
                    <th className="pb-2 pr-4">GHG (t)</th>
                    <th className="pb-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((r) => (
                    <tr key={r.date + r.activity} className="border-b border-green-50">
                      <td className="py-3 tabular-nums text-[#0F172A]">{r.date}</td>
                      <td className="py-3 text-[#64748B]">{r.sector}</td>
                      <td className="py-3 text-[#0F172A]">{r.activity}</td>
                      <td className="py-3 tabular-nums">{r.qty}</td>
                      <td className="py-3 tabular-nums font-semibold">{r.ghg}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-semibold text-[#16A34A]">
                          VERIFIED
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-center gap-4 text-sm text-[#64748B]">
              <button type="button">←</button>
              <span className="font-semibold text-[#0F172A]">1</span>
              <button type="button">→</button>
              <button type="button">›</button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h3 className="font-bold text-[#0F172A]">Scope Breakdown</h3>
                <p className="text-xs uppercase tracking-wide text-[#64748B]">
                  Emissions Distribution (%)
                </p>
              </div>
            </div>
            <div className="space-y-5">
              {[
                { label: "Scope 1 (Direct)", pct: 64, bar: "w-[64%]", bg: "bg-[#14532d]" },
                { label: "Scope 2 (Indirect)", pct: 22, bar: "w-[22%]", bg: "bg-[#166534]" },
                { label: "Scope 3 (Chain)", pct: 14, bar: "w-[14%]", bg: "bg-[#86efac]" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="text-[#0F172A]">{s.label}</span>
                    <span className="tabular-nums font-semibold text-[#64748B]">{s.pct}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-green-50">
                    <div className={`h-full rounded-full ${s.bg}`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-relaxed text-[#64748B]">
              TOTAL EMISSIONS FOR CURRENT PERIOD: 1,062.81 tCo2 | TARGET REDUCTION: 31% vs 43%
            </p>
            <button
              type="button"
              className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-md hover:bg-green-600"
              aria-label="AI assistant"
            >
              <Bot className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
