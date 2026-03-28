import { Bot, Sparkles, X } from "lucide-react"
import { useState } from "react"

export function FloatingAIAssistant() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg transition hover:bg-green-600"
        aria-label="Open CarbonBot assistant"
      >
        <Sparkles className="h-6 w-6" />
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[360px] flex-col overflow-hidden rounded-xl border border-green-100 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-green-100 bg-green-50 px-4 py-3">
            <div className="flex items-center gap-2 font-semibold text-[#0F172A]">
              <Bot className="h-5 w-5 text-[#22C55E]" />
              CarbonBot
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded p-1 text-slate-500 hover:bg-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            <div className="rounded-lg bg-slate-50 p-3 text-[#64748B]">
              Hi — I can summarize emissions, explain compliance deadlines, or suggest
              reduction pathways for Jharia Mine.
            </div>
            <div className="rounded-lg bg-green-50 p-3 text-[#0F172A]">
              Example: &quot;What&apos;s our biggest Scope 1 source this month?&quot;
            </div>
            <div className="rounded-lg bg-green-50 p-3 text-[#0F172A]">
              Example: &quot;When is the next BEE PAT audit due?&quot;
            </div>
          </div>
          <div className="border-t border-green-100 p-3">
            <input
              type="text"
              placeholder="Ask CarbonBot..."
              className="w-full rounded-lg border border-green-100 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#22C55E]/40"
            />
          </div>
        </div>
      )}
    </>
  )
}
