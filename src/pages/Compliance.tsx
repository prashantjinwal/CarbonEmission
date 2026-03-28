import { Search } from "lucide-react"

const reports = [
  {
    name: "FY25 MoC GHG Return",
    fw: "MoC Annual GHG",
    period: "Apr 2024 – Mar 2025",
    submitted: "2025-03-12",
    status: "Verified",
    st: "success" as const,
  },
  {
    name: "BEE PAT Cycle 12",
    fw: "BEE PAT Scheme",
    period: "2023–24",
    submitted: "2025-02-01",
    status: "Under Review",
    st: "info" as const,
  },
  {
    name: "UNFCCC Draft",
    fw: "UNFCCC",
    period: "2024",
    submitted: "—",
    status: "Draft",
    st: "draft" as const,
  },
  {
    name: "MoEFCC Annexure",
    fw: "MoEFCC",
    period: "Q3 2025",
    submitted: "2025-09-20",
    status: "Verified",
    st: "success" as const,
  },
  {
    name: "CIL Internal Audit",
    fw: "CIL Internal Audit",
    period: "FY25",
    submitted: "2025-01-15",
    status: "Under Review",
    st: "info" as const,
  },
]

const auditLog = [
  {
    action: "Report exported",
    desc: "MoC Annual GHG PDF generated",
    who: "Arjun Singh",
    when: "Today · 09:14",
  },
  {
    action: "Data refresh",
    desc: "Scope 1–3 totals recalculated from source logs",
    who: "System",
    when: "Yesterday · 18:02",
  },
  {
    action: "Reminder set",
    desc: "BEE PAT audit deadline",
    who: "Priya Nair",
    when: "Mar 26, 2026",
  },
  {
    action: "Submission",
    desc: "MoC GHG return filed",
    who: "Arjun Singh",
    when: "Mar 12, 2025",
  },
  {
    action: "Access review",
    desc: "Auditor role granted (read-only)",
    who: "Admin",
    when: "Mar 01, 2025",
  },
]

export function Compliance() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-green-100 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-[#0F172A]">
            Regulatory Compliance Status — FY 2025-26
          </h1>
          <p className="text-sm text-[#64748B]">Ministry of Coal · BEE · UNFCCC</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-[#16A34A]">
            MoC Report — Submitted ✅
          </span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-[#F59E0B]">
            BEE Audit — Due in 18 days ⚠️
          </span>
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-[#EF4444]">
            UNFCCC Filing — Pending 🔴
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
          >
            Generate Compliance Report
          </button>
          <button
            type="button"
            className="rounded-lg border border-[#22C55E] px-4 py-2 text-sm font-medium text-[#22C55E] hover:bg-green-50"
          >
            Schedule Auto-Submit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-[#0F172A]">Build New Report</h2>
          <div className="space-y-4 text-sm">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">
                1. Select Framework
              </p>
              <div className="space-y-2">
                {[
                  "MoC Annual GHG",
                  "BEE PAT Scheme",
                  "UNFCCC",
                  "MoEFCC",
                  "CIL Internal Audit",
                ].map((x, i) => (
                  <label key={x} className="flex items-center gap-2">
                    <input type="radio" name="fw" defaultChecked={i === 0} />
                    {x}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">
                2. Reporting Period
              </p>
              <div className="flex gap-2">
                <input type="date" className="w-full rounded-lg border border-slate-200 px-2 py-2 text-xs" />
                <input type="date" className="w-full rounded-lg border border-slate-200 px-2 py-2 text-xs" />
              </div>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">
                3. Include Sections
              </p>
              <div className="space-y-1">
                {[
                  "GHG Emissions Scope 1/2/3",
                  "Emission Intensity",
                  "Carbon Sink Data",
                  "Energy Consumption",
                  "Strategy Progress",
                  "Methane Capture",
                  "Carbon Credits",
                ].map((x) => (
                  <label key={x} className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked />
                    {x}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">
                4. Output Format
              </p>
              <div className="flex gap-2">
                {["PDF", "Excel", "XML"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      f === "PDF"
                        ? "bg-[#22C55E] text-white"
                        : "border border-green-200 text-[#64748B]"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="w-full rounded-lg bg-[#22C55E] py-2.5 text-sm font-medium text-white hover:bg-green-600"
            >
              Generate Report
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-[#0F172A]">Upcoming Deadlines</h2>
          <ul className="space-y-3 text-sm">
            <li className="border-l-[3px] border-red-500 pl-3">
              <div className="font-semibold text-[#0F172A]">UNFCCC Interim Filing</div>
              <div className="text-[#64748B]">Apr 15, 2026 · 12 days</div>
              <button
                type="button"
                className="mt-1 rounded bg-[#22C55E] px-2 py-1 text-xs text-white"
              >
                Start Filing
              </button>
            </li>
            <li className="border-l-[3px] border-amber-400 pl-3">
              <div className="font-semibold text-[#0F172A]">BEE PAT Cycle Audit</div>
              <div className="text-[#64748B]">Apr 30, 2026 · 27 days</div>
              <button
                type="button"
                className="mt-1 rounded border border-[#22C55E] px-2 py-1 text-xs text-[#22C55E]"
              >
                Prepare Data
              </button>
            </li>
            <li className="border-l-[3px] border-amber-400 pl-3">
              <div className="font-semibold text-[#0F172A]">CIL Regional Report</div>
              <div className="text-[#64748B]">May 15, 2026 · 42 days</div>
              <button
                type="button"
                className="mt-1 rounded border border-[#22C55E] px-2 py-1 text-xs text-[#22C55E]"
              >
                View Template
              </button>
            </li>
            <li className="border-l-[3px] border-green-500 pl-3">
              <div className="font-semibold text-[#0F172A]">MoC Annual GHG Return</div>
              <div className="text-[#64748B]">Jun 30, 2026 · 88 days</div>
              <button type="button" className="mt-1 text-xs font-medium text-[#22C55E] hover:underline">
                Set Reminder
              </button>
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-[#0F172A]">Regulatory Metrics</h2>
          <p className="text-xs text-[#64748B]">Auto-calculated from logged data</p>
          <dl className="mt-4 space-y-3 border-t border-green-100 pt-4 text-sm">
            {[
              ["Scope 1 Emissions", "8,200 tCO₂e"],
              ["Scope 2 Emissions", "3,100 tCO₂e"],
              ["Scope 3 Emissions", "1,150 tCO₂e"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-green-50 pb-2">
                <dt className="text-[#64748B]">{k}</dt>
                <dd className="tabular-nums font-medium text-[#0F172A]">{v}</dd>
              </div>
            ))}
            <div className="flex justify-between border-b border-green-50 pb-2">
              <dt className="text-[#64748B]">Total GHG</dt>
              <dd className="text-lg font-bold text-[#0F172A]">12,450 tCO₂e</dd>
            </div>
            {[
              ["Emission Intensity", "0.84 tCO₂e/tonne"],
              ["Energy Consumed", "48,200 GJ"],
              ["Methane Captured", "320 tCH₄"],
              ["Carbon Credits", "245 credits"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-green-50 pb-2">
                <dt className="text-[#64748B]">{k}</dt>
                <dd className="tabular-nums font-medium text-[#0F172A]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 rounded-lg bg-green-50 p-3 text-xs text-[#0F172A]">
            ✅ Your intensity (0.84) is below BEE PAT target (0.92)
          </div>
          <button
            type="button"
            className="mt-3 rounded-lg border border-[#22C55E] px-3 py-1.5 text-xs font-medium text-[#22C55E] hover:bg-green-50"
          >
            Refresh Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 font-bold text-[#0F172A]">Past Compliance Reports</h2>
          <div className="mb-4 flex flex-wrap gap-2">
            <div className="relative flex-1 min-w-[120px]">
              <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
              <input
                type="search"
                placeholder="Search..."
                className="w-full rounded-lg border border-slate-200 py-1.5 pl-8 pr-2 text-xs"
              />
            </div>
            <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs">
              <option>Framework</option>
            </select>
            <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs">
              <option>Year</option>
            </select>
            <select className="rounded-lg border border-slate-200 px-2 py-1.5 text-xs">
              <option>Status</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-green-100 text-[#64748B]">
                  <th className="pb-2">Report Name</th>
                  <th className="pb-2">Framework</th>
                  <th className="pb-2">Period</th>
                  <th className="pb-2">Submitted</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr key={r.name} className="border-b border-green-50">
                    <td className="py-2 font-medium text-[#0F172A]">{r.name}</td>
                    <td className="py-2 text-[#64748B]">{r.fw}</td>
                    <td className="py-2">{r.period}</td>
                    <td className="py-2 tabular-nums">{r.submitted}</td>
                    <td className="py-2">
                      <span
                        className={`rounded-full px-2 py-0.5 font-medium ${
                          r.st === "success"
                            ? "bg-green-50 text-[#16A34A]"
                            : r.st === "info"
                              ? "bg-blue-50 text-[#3B82F6]"
                              : "bg-slate-100 text-[#64748B]"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="py-2">
                      <button type="button" className="text-[#22C55E] hover:underline">
                        View
                      </button>{" "}
                      <button type="button" className="text-[#22C55E] hover:underline">
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex justify-center gap-2 text-xs text-[#64748B]">
            <button type="button">←</button>
            <span className="font-semibold">1</span>
            <button type="button">→</button>
          </div>
        </div>

        <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-[#0F172A]">Compliance Audit Log</h2>
          <p className="text-xs text-[#64748B]">Tamper-proof timestamped record</p>
          <ul className="relative mt-6 space-y-6 border-l-2 border-green-200 pl-6">
            {auditLog.map((e, i) => (
              <li key={i} className="relative">
                <span
                  className={`absolute -left-[1.4rem] top-1 h-3 w-3 rounded-full border-2 border-white ${
                    i === 0 ? "bg-[#22C55E]" : i < 3 ? "bg-[#3B82F6]" : "bg-[#94a3b8]"
                  }`}
                />
                <p className="font-semibold text-[#0F172A]">{e.action}</p>
                <p className="text-sm text-[#64748B]">{e.desc}</p>
                <p className="mt-1 text-[10px] text-[#94a3b8]">
                  by {e.who} · {e.when}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
