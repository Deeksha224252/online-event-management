import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import EventForm from "./pages/EventForm";
import Summary from "./pages/Summary";
import Confirmation from "./pages/Confirmation";
import Admin from "./pages/Admin";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/event" element={<EventForm />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}