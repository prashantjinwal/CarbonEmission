import { MapPin } from "lucide-react"
import { Link } from "react-router-dom"

const sites = [
  { name: "Jharia Mine", state: "Jharkhand", status: "ON TRACK", emissions: "12,450 tCO2e" },
  { name: "Bokaro Open Cast", state: "Jharkhand", status: "MONITOR", emissions: "8,120 tCO2e" },
  { name: "North Karnapura", state: "Jharkhand", status: "ON TRACK", emissions: "5,980 tCO2e" },
]

export function MineSites() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0F172A]">Mine Sites</h1>
        <p className="text-[#64748B]">Operational footprint across licensed extraction zones.</p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {sites.map((s) => (
          <div
            key={s.name}
            className="rounded-xl border border-green-100 bg-white p-6 shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
              <MapPin className="h-5 w-5 text-[#22C55E]" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#0F172A]">{s.name}</h2>
            <p className="text-sm text-[#64748B]">{s.state}</p>
            <p className="mt-3 text-xs font-semibold text-[#16A34A]">{s.status}</p>
            <p className="mt-1 text-sm tabular-nums text-[#0F172A]">{s.emissions}</p>
            <Link
              to="/dashboard"
              className="mt-4 inline-block text-sm font-medium text-[#22C55E] hover:underline"
            >
              Open dashboard →
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
