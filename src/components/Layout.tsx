import { Outlet } from "react-router-dom"
import { FloatingAIAssistant } from "./FloatingAIAssistant"
import { Header } from "./Header"
import { Sidebar } from "./Sidebar"

export function Layout() {
  return (
    <div className="min-h-screen bg-green-50">
      <Sidebar />
      <div className="pl-56">
        <Header />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
      <FloatingAIAssistant />
    </div>
  )
}
