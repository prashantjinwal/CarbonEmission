import { Factory, Leaf, MoreHorizontal, Plus } from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { CardSkeleton } from "../components/Skeleton"
import {
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const trendData = [
  { m: "Jan", t: 11800, s: 2400 },
  { m: "Feb", t: 12100, s: 2550 },
  { m: "Mar", t: 11950, s: 2680 },
  { m: "Apr", t: 12200, s: 2800 },
  { m: "May", t: 12450, s: 3000 },
  { m: "Jun", t: 12450, s: 3200 },
]

const sectorPie = [
  { name: "Blasting", value: 42, color: "#14532d" },
  { name: "Transport", value: 26, color: "#166534" },
  { name: "Extraction", value: 18, color: "#22c55e" },
  { name: "Other", value: 12, color: "#bbf7d0" },
]

const hotspots = [
  { label: "Excavator Fleet A", val: 4290, w: "w-[92%]" },
  { label: "Deep Shaft Ventilation", val: 2850, w: "w-[68%]" },
  { label: "Site Logistics", val: 1120, w: "w-[38%]" },
  { label: "Washing Plant", val: 890, w: "w-[32%]" },
  { label: "Admin Block", val: 410, w: "w-[18%]" },
]

export function Dashboard() {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 500)
    return () => window.clearTimeout(t)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <CardSkeleton className="lg:col-span-2 min-h-[320px]" />
          <CardSkeleton className="min-h-[320px]" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <span className="absolute right-4 top-4 rounded-md bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">
            -2.4% vs Q1
          </span>
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
            <Factory className="h-5 w-5 text-red-600" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
            Total Emissions
          </p>
          <p className="mt-1 font-[system-ui] text-[32px] font-bold tabular-nums text-[#0F172A]">
            12,450{" "}
            <span className="text-base font-semibold text-[#64748B]">tCO2e</span>
          </p>
          <p className="mt-1 text-xs text-[#64748B]">+8% Active</p>
        </div>
        <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <span className="absolute right-4 top-4 rounded-md bg-green-50 px-2 py-0.5 text-xs font-semibold text-[#16A34A]">
            +15% Active
          </span>
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
            <Leaf className="h-5 w-5 text-[#16A34A]" />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
            Sink Capacity
          </p>
          <p className="mt-1 font-[system-ui] text-[32px] font-bold tabular-nums text-[#0F172A]">
            3,200 <span className="text-base font-semibold text-[#64748B]">tCO2e</span>
          </p>
        </div>
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
            Emission Gap
          </p>
          <p className="mt-1 font-[system-ui] text-[32px] font-bold tabular-nums text-[#0F172A]">
            9,250 <span className="text-base font-semibold text-[#64748B]">tCO2e</span>
          </p>
          <p className="mt-2 text-sm text-[#64748B]">Target: 0,000</p>
        </div>
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#64748B]">
            Neutrality Progress
          </p>
          <p className="mt-1 text-4xl font-bold tabular-nums text-[#0F172A]">26%</p>
          <p className="mt-1 text-sm text-[#64748B]">% Net Zero</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#0F172A]">Emission Trends</h2>
              <p className="text-sm text-[#64748B]">
                Historical performance vs Neutrality Targets
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#14532d]" /> tCO2e
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-4 border-t-2 border-dashed border-[#22c55e]" /> Sink
              </span>
            </div>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="m" tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} />
                <YAxis tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #d1fae5",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="t"
                  name="tCO2e"
                  stroke="#14532d"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="s"
                  name="Sink"
                  stroke="#22c55e"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#0F172A]">Sector Distribution</h2>
          <div className="relative mx-auto mt-4 h-[200px] w-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorPie}
                  dataKey="value"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={2}
                >
                  {sectorPie.map((e) => (
                    <Cell key={e.name} fill={e.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => (typeof v === "number" ? `${v}%` : String(v))} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xl font-bold tabular-nums text-[#0F172A]">12.4k</span>
              <span className="text-xs text-[#64748B]">tCO2e</span>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-xs">
            {sectorPie.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-[#0F172A]">
                  <span className="h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="tabular-nums text-[#64748B]">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-bold text-[#0F172A]">Recent Alerts</h2>
            <MoreHorizontal className="h-5 w-5 text-[#64748B]" />
          </div>
          <ul className="space-y-4 text-sm">
            <li className="border-l-4 border-red-500 pl-3">
              <span aria-hidden>🔴</span>{" "}
              <span className="font-semibold text-[#0F172A]">Methane Spike — Sector 4</span>
              <p className="text-[#64748B]">Exceeded safety threshold by 12%</p>
              <p className="text-xs text-[#94a3b8]">2 days ago</p>
            </li>
            <li className="border-l-4 border-green-500 pl-3">
              <span aria-hidden>🟢</span>{" "}
              <span className="font-semibold text-[#0F172A]">Aforestation Milestone</span>
              <p className="text-[#64748B]">Green belt expansion reached 45 hectares</p>
              <p className="text-xs text-[#94a3b8]">Yesterday</p>
            </li>
            <li className="border-l-4 border-slate-300 pl-3">
              <span aria-hidden>⚪</span>{" "}
              <span className="font-semibold text-[#0F172A]">New Filter Installation</span>
              <p className="text-[#64748B]">Scrubber unit active in Washing Plant</p>
              <p className="text-xs text-[#94a3b8]">3 days ago</p>
            </li>
          </ul>
        </div>

        <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-[#0F172A]">Emission Hotspots</h2>
          <ul className="space-y-4">
            {hotspots.map((h, i) => (
              <li key={h.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-[#0F172A]">{h.label}</span>
                  <span className="tabular-nums font-semibold text-[#64748B]">
                    {h.val.toLocaleString()} t
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-green-50">
                  <div
                    className="h-full rounded-full bg-[#14532d]"
                    style={{
                      width: `${90 - i * 14}%`,
                      opacity: 1 - i * 0.12,
                      background: `linear-gradient(90deg, #14532d, #22c55e)`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-[#0F172A]">Neutrality Roadmap</h2>
          <div className="space-y-4">
            <div className="rounded-lg border border-green-100 p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0F172A]">Bio-Sequestration</span>
                <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-[#16A34A]">
                  Active
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Targeting 5,000 tCO2e offset by Q4
              </p>
            </div>
            <div className="rounded-lg border border-green-100 p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[#0F172A]">Renewable Transition</span>
                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-[#3B82F6]">
                  Phase 1
                </span>
              </div>
              <p className="mt-1 text-xs text-[#64748B]">
                Solar farm installation in progress
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <Link
              to="/carbon-sink"
              className="text-[#22C55E] font-medium hover:underline"
            >
              Carbon Sink Estimator →
            </Link>
            <Link to="/pathways" className="text-[#22C55E] font-medium hover:underline">
              Neutrality Pathways →
            </Link>
          </div>
          <button
            type="button"
            className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-md hover:bg-green-600"
            aria-label="Add strategy"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
