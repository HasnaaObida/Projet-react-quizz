import React, { useState } from "react";
import { BrowserRouter,Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";
import Result from "./pages/Result";

function App() {
  const [score, newScore] = useState(0);
  const resetScore = () => newScore(0);

  return (
    <BrowserRouter>
      <div class="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz score={score} newScore={newScore} />} />
          <Route path="/result" element={<Result score={score} resetScore={resetScore} />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;