import React from "react";
import Home from "./pages/Home";
import Service from "./pages/Service";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:slugUrl" element={<Service />} /> {/* NEW: Dynamic service pages */}
      </Routes>
    </Router>
  );
}

export default App;