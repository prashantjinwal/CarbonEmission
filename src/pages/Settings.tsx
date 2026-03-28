import { useState } from "react"

const tabs = [
  "Mine Profile",
  "Emission Factors",
  "User Management",
  "Integrations",
  "Notifications",
  "Audit Log",
] as const

const users = [
  { name: "Arjun Singh", email: "arjun.singh@mine.co.in", role: "Site Manager", status: "Active" },
  { name: "Priya Nair", email: "priya.nair@mine.co.in", role: "Auditor", status: "Active" },
  { name: "Ravi K.", email: "ravi.k@mine.co.in", role: "Operator", status: "Invited" },
]

export function Settings() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Mine Profile")

  return (
    <div className="rounded-xl border border-green-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-2 border-b border-green-100 pb-4">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-lg px-3 py-2 text-sm font-medium ${
              tab === t
                ? "bg-[#22C55E] text-white"
                : "text-[#64748B] hover:bg-green-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Mine Profile" && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {[
            ["Mine Name", "Jharia Mine"],
            ["CIL Region", "Eastern Coalfields"],
            ["State", "Jharkhand"],
            ["District", "Dhanbad"],
            ["License Number", "JH-2018-4421"],
            ["Mine Size (ha)", "450"],
            ["Contact Person", "Arjun Singh"],
          ].map(([label, val]) => (
            <div key={label}>
              <label className="text-[10px] font-semibold uppercase text-[#64748B]">{label}</label>
              <input
                defaultValue={val}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <button
              type="button"
              className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {tab === "User Management" && (
        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            <input
              type="email"
              placeholder="Email"
              className="min-w-[200px] flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
            />
            <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <option>Mine Admin</option>
              <option>Operator</option>
              <option>Auditor</option>
            </select>
            <button
              type="button"
              className="rounded-lg bg-[#22C55E] px-4 py-2 text-sm font-medium text-white hover:bg-green-600"
            >
              Send Invite
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-green-100 text-[#64748B]">
                  <th className="pb-2">Name</th>
                  <th className="pb-2">Email</th>
                  <th className="pb-2">Role</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-green-50">
                    <td className="py-3 font-medium text-[#0F172A]">{u.name}</td>
                    <td className="py-3 text-[#64748B]">{u.email}</td>
                    <td className="py-3">{u.role}</td>
                    <td className="py-3">
                      <span
                        className={
                          u.status === "Active"
                            ? "rounded-full bg-green-50 px-2 py-0.5 text-xs text-[#16A34A]"
                            : "rounded-full bg-amber-50 px-2 py-0.5 text-xs text-[#F59E0B]"
                        }
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3">
                      <button type="button" className="text-[#22C55E] hover:underline">
                        Edit
                      </button>{" "}
                      <button type="button" className="text-[#EF4444] hover:underline">
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab !== "Mine Profile" && tab !== "User Management" && (
        <p className="mt-6 text-sm text-[#64748B]">
          {tab}: configuration placeholder — connect integrations and notification channels in a
          production deployment.
        </p>
      )}
    </div>
  )
}
