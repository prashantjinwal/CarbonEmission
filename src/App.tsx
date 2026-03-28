import { Navigate, Route, Routes } from "react-router-dom"
import { ToastProvider } from "./context/ToastContext"
import { Layout } from "./components/Layout"
import { CarbonSink } from "./pages/CarbonSink"
import { Compliance } from "./pages/Compliance"
import { Dashboard } from "./pages/Dashboard"
import { Emissions } from "./pages/Emissions"
import { Login } from "./pages/Login"
import { MineSites } from "./pages/MineSites"
import { Pathways } from "./pages/Pathways"
import { Reports } from "./pages/Reports"
import { Settings } from "./pages/Settings"

export default function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mine-sites" element={<MineSites />} />
          <Route path="/emissions" element={<Emissions />} />
          <Route path="/carbon-sink" element={<CarbonSink />} />
          <Route path="/pathways" element={<Pathways />} />
          <Route path="/compliance" element={<Compliance />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </ToastProvider>
  )
}
