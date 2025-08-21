import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CircuitSimulator from "./components/CircuitSimulator";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/simulator" element={<CircuitSimulator />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;