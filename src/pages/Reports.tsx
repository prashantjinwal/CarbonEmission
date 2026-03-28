import { FileBarChart, FileSpreadsheet, Leaf, Shield } from "lucide-react"

export function Reports() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm lg:col-span-2">
        <h2 className="mb-6 text-lg font-bold text-[#0F172A]">Generate New Report</h2>
        <div className="space-y-4 text-sm">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">Report Type</p>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input type="radio" name="rt" defaultChecked />
                <FileBarChart className="h-4 w-4 text-[#22C55E]" />
                Monthly Emission Summary
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="rt" />
                <Leaf className="h-4 w-4 text-[#22C55E]" />
                Annual Carbon Audit
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="rt" />
                <Shield className="h-4 w-4 text-[#22C55E]" />
                Regulatory Compliance
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="rt" />
                <FileSpreadsheet className="h-4 w-4 text-[#22C55E]" />
                Neutrality Progress Report
              </label>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] uppercase text-[#64748B]">From</label>
              <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-xs" />
            </div>
            <div>
              <label className="text-[10px] uppercase text-[#64748B]">To</label>
              <input type="date" className="mt-1 w-full rounded-lg border border-slate-200 px-2 py-2 text-xs" />
            </div>
          </div>
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">Sections</p>
            {["Executive summary", "Charts & tables", "Methodology", "Appendix"].map((s) => (
              <label key={s} className="flex items-center gap-2 py-0.5">
                <input type="checkbox" defaultChecked />
                {s}
              </label>
            ))}
          </div>
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">Mine Branding</p>
            <div className="rounded-lg border border-dashed border-green-200 p-4 text-center text-xs text-[#64748B]">
              Logo upload
            </div>
            <input
              type="text"
              placeholder="Mine display name"
              defaultValue="Jharia Mine — Jharkhand"
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase text-[#64748B]">Format</p>
            <div className="flex gap-2">
              <button
                type="button"
                className="rounded-full bg-[#22C55E] px-4 py-1.5 text-xs font-medium text-white"
              >
                PDF
              </button>
              <button
                type="button"
                className="rounded-full border border-green-200 px-4 py-1.5 text-xs text-[#64748B]"
              >
                Excel
              </button>
              <button
                type="button"
                className="rounded-full border border-green-200 px-4 py-1.5 text-xs text-[#64748B]"
              >
                Both
              </button>
            </div>
          </div>
          <button
            type="button"
            className="w-full rounded-lg bg-[#22C55E] py-3 text-sm font-medium text-white hover:bg-green-600"
          >
            Generate Report
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-green-100 bg-white p-0 shadow-sm lg:col-span-3">
        <div className="rounded-t-xl bg-green-50 px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#14532d]">
          Report Preview
        </div>
        <div className="max-h-[560px] overflow-y-auto p-6">
          <div className="rounded-lg border border-green-100 bg-white p-6 text-left shadow-inner">
            <div className="flex items-start justify-between border-b border-green-100 pb-4">
              <div>
                <p className="text-xs text-[#64748B]">CONFIDENTIAL</p>
                <h3 className="text-xl font-bold text-[#0F172A]">Jharia Mine — Jharkhand</h3>
                <p className="text-xs text-[#64748B]">March 29, 2026</p>
              </div>
              <div className="flex h-14 w-14 items-center justify-center rounded border border-dashed border-green-200 text-[10px] text-[#64748B]">
                LOGO
              </div>
            </div>
            <p className="mt-4 text-sm font-semibold text-[#0F172A]">Table of Contents</p>
            <ul className="mt-2 space-y-1 text-xs text-[#64748B]">
              <li>1. Overview .................. 3</li>
              <li>2. Emissions ............... 5</li>
              <li>3. Sinks & offsets ......... 12</li>
            </ul>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex h-28 items-center justify-center rounded-lg border-2 border-dashed border-green-200 bg-green-50/50 text-xs text-[#64748B]">
                Emission Chart
              </div>
              <div className="flex h-28 items-center justify-center rounded-lg border-2 border-dashed border-green-200 bg-green-50/50 text-xs text-[#64748B]">
                Data Table
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-2 w-full rounded bg-slate-100" />
              <div className="h-2 w-5/6 rounded bg-slate-100" />
              <div className="h-2 w-4/6 rounded bg-slate-100" />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 border-t border-green-100 p-4">
          <button
            type="button"
            className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
          >
            Download PDF
          </button>
          <button
            type="button"
            className="rounded-lg border border-[#22C55E] px-4 py-2 text-sm font-medium text-[#22C55E] hover:bg-green-50"
          >
            Download Excel
          </button>
        </div>
      </div>
    </div>
  )
}
