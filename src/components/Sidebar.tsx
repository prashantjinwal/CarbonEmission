import {
  BarChart3,
  FileText,
  Grid3X3,
  Headphones,
  LogOut,
  MapPin,
  Search,
  Settings,
  Shield,
} from "lucide-react"
import { NavLink } from "react-router-dom"
import { LeafIcon } from "./LeafIcon"
import { useToast } from "../context/ToastContext"

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: Grid3X3 },
  { to: "/mine-sites", label: "Mine Sites", icon: MapPin },
  { to: "/emissions", label: "Emission Analytics", icon: BarChart3 },
  { to: "/compliance", label: "Compliance", icon: Shield },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/settings", label: "Settings", icon: Settings },
] as const

export function Sidebar() {
  const { showToast } = useToast()

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-56 flex-col bg-[#1C4A2E] text-white">
      <div className="border-b border-white/10 px-4 py-5">
        <div className="mb-4 flex items-center gap-2">
          <LeafIcon className="h-7 w-7 text-white" />
          <div>
            <div className="text-base font-bold leading-tight">CarbonNigrani</div>
            <div className="text-[9px] font-medium uppercase tracking-widest text-[#86efac]/80">
              Environmental Intelligence
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
          <input
            type="search"
            placeholder="Search parameters, sites or reports..."
            className="w-full rounded-lg border border-white/10 bg-white/10 py-2 pl-9 pr-3 text-xs text-white placeholder:text-white/45 outline-none focus:ring-1 focus:ring-white/30"
          />
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex h-10 items-center gap-3 rounded-lg px-4 text-sm transition ${
                isActive
                  ? "bg-[#2D6A4F] text-white"
                  : "text-white/90 hover:bg-white/10"
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0 opacity-90" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-3 border-t border-white/10 px-4 py-5">
        <button
          type="button"
          onClick={() => showToast("ESG Report generation started...", "success")}
          className="w-full rounded-lg border border-white px-3 py-2.5 text-center text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white/10"
        >
          Export ESG Report
        </button>
        <a
          href="#support"
          className="flex items-center gap-2 text-sm text-white/85 hover:text-white"
        >
          <Headphones className="h-4 w-4" />
          Support
        </a>
        <NavLink
          to="/login"
          className="flex items-center gap-2 text-sm text-white/85 hover:text-white"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </NavLink>
      </div>
    </aside>
  )
}
