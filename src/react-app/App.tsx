import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "@/react-app/pages/Home";
import AboutPage from "@/react-app/pages/About";
import CustomizePage from "@/react-app/pages/Customize";
import PreDesignedPage from "@/react-app/pages/PreDesigned";
import AdminPage from "@/react-app/pages/Admin";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/customize" element={<CustomizePage />} />
        <Route path="/pre-designed" element={<PreDesignedPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}
