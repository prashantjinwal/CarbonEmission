import { Bell, Search, Wifi } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-green-100 bg-white px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <h1 className="truncate text-base font-bold text-[#0F172A]">
          Jharia Mine — Jharkhand
        </h1>
        <span className="shrink-0 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-semibold text-[#16A34A]">
          ON TRACK
        </span>
      </div>
      <div className="hidden max-w-xl flex-1 px-4 md:block">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
          <input
            type="search"
            placeholder="Search analytics or locations..."
            className="w-full rounded-full border border-transparent bg-slate-100 py-2 pl-11 pr-4 text-sm text-[#0F172A] outline-none focus:bg-white focus:ring-2 focus:ring-[#22C55E]/30"
          />
        </div>
      </div>
      <div className="flex flex-1 items-center justify-end gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-[#64748B] hover:bg-green-50"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
        </button>
        <Wifi className="h-5 w-5 text-[#64748B]" aria-hidden />
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1C4A2E] text-xs font-bold text-white">
            AS
          </div>
          <div className="hidden text-left sm:block">
            <div className="text-sm font-semibold text-[#0F172A]">Arjun Singh</div>
            <div className="text-xs text-[#64748B]">Site Manager</div>
          </div>
        </div>
      </div>
    </header>
  )
}
