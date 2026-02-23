import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";


export default function Router() {
  return (
    <BrowserRouter>
    <layout><Routes>
        <Route path="/" element={<App />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/clients" element={<clients />} />
      </Routes>
      </layout>
      
    </BrowserRouter>
  );
}
