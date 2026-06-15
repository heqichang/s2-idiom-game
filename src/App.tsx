import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { DictionaryPage } from "@/pages/DictionaryPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/dictionary" element={<DictionaryPage />} />
      </Routes>
    </Router>
  );
}
