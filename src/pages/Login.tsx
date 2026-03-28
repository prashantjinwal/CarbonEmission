import { Eye, EyeOff, Lock, Mail } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { LeafIcon } from "../components/LeafIcon"

export function Login() {
  const navigate = useNavigate()
  const [showPwd, setShowPwd] = useState(false)

  return (
    <div className="flex min-h-screen">
      <div className="relative hidden w-[42%] flex-col bg-[#1C4A2E] p-8 text-white lg:flex">
        <div className="mb-10 flex items-center gap-2">
          <LeafIcon className="h-8 w-8" />
          <span className="text-lg font-bold">CarbonNigrani</span>
        </div>
        <h2 className="max-w-md text-3xl font-bold leading-tight">
          Quantify. Reduce. Achieve Carbon Neutrality.
        </h2>
        <p className="mt-4 max-w-lg text-base text-white/70">
          The definitive intelligence platform for mining enterprises to lead the global
          ecological transition.
        </p>
        <div className="relative mt-10 flex-1 overflow-hidden rounded-xl">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80"
            alt="Coal mine operations"
            className="h-full min-h-[280px] w-full object-cover"
          />
          <div className="absolute inset-0 rounded-xl bg-black/45" />
        </div>
        <div className="mt-8">
          <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs tracking-wide text-white/90">
            ✦ TRUSTED BY 40+ MINING HUBS GLOBALLY
          </span>
        </div>
      </div>

      <div className="flex w-full flex-1 items-center justify-center bg-white px-6 py-12 lg:w-[58%]">
        <div className="w-full max-w-md">
          <h1 className="text-[28px] font-bold text-[#0F172A]">Welcome Back</h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Please enter your credentials to access the intelligence dashboard.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault()
              navigate("/dashboard")
            }}
          >
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wide text-[#64748B]">
                Access Role
              </label>
              <select
                defaultValue="Mine Admin"
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0F172A] outline-none focus:ring-2 focus:ring-[#22C55E]/40"
              >
                <option>Mine Admin</option>
                <option>Operator</option>
                <option>Auditor</option>
                <option>Government Official</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-medium uppercase tracking-wide text-[#64748B]">
                Corporate Email
              </label>
              <div className="relative mt-1.5">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-[#22C55E]/40"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-medium uppercase tracking-wide text-[#64748B]">
                  Security Key
                </label>
                <button type="button" className="text-xs font-medium text-[#3B82F6] hover:underline">
                  Forgot?
                </button>
              </div>
              <div className="relative mt-1.5">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94a3b8]" />
                <input
                  type={showPwd ? "text" : "password"}
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-10 text-sm outline-none focus:ring-2 focus:ring-[#22C55E]/40"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                  aria-label={showPwd ? "Hide password" : "Show password"}
                >
                  {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <label className="flex items-center gap-2 text-sm text-[#64748B]">
              <input type="checkbox" className="rounded border-slate-300 text-[#22C55E]" />
              Stay logged in for 30 days
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#22C55E] py-3 text-sm font-medium text-white transition hover:bg-green-600"
            >
              Enter Dashboard →
            </button>
          </form>

          <div className="relative my-8 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <span className="relative bg-white px-3 text-xs uppercase tracking-wide text-[#64748B]">
              Verification required
            </span>
          </div>
          <p className="text-center text-sm text-[#64748B]">
            New mine installation?{" "}
            <button type="button" className="font-semibold text-[#0F172A] hover:underline">
              Register here
            </button>
          </p>
          <p className="mt-4 text-center">
            <button type="button" className="text-xs text-[#64748B] hover:text-[#0F172A]">
              ⟳ Contact Security Operations
            </button>
          </p>
          <p className="mt-10 text-center text-[10px] text-[#64748B]">
            ● SYSTEMS OPERATIONAL | TIER 1 DATA INTEGRITY
          </p>
        </div>
      </div>
    </div>
  )
}
