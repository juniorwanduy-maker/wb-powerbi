import { Route, Routes } from "react-router-dom";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import PowerBI from "@/pages/PowerBI";
import Dashboards from "@/pages/Dashboards";
import DashboardDetail from "@/pages/DashboardDetail";
import Services from "@/pages/Services";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="power-bi" element={<PowerBI />} />
        <Route path="dashboards" element={<Dashboards />} />
        <Route path="dashboards/:slug" element={<DashboardDetail />} />
        <Route path="servicos" element={<Services />} />
        <Route path="contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
