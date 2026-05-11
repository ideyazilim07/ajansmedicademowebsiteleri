import { BrowserRouter, Routes, Route } from "react-router-dom";
import ClinicPage from "./components/ClinicPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* /pergedental, /niluferfizyoterapi, /ozelklinik vb. */}
        <Route path="/:slug" element={<ClinicPage />} />
        {/* /demo?clinic=pergedental */}
        <Route path="/demo" element={<ClinicPage />} />
        {/* Kök URL → default demo */}
        <Route path="/" element={<ClinicPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
