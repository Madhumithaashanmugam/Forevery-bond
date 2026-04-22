import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import AskPage from "./Pages/AskPage/AskPage";
import SuccessPage from "./Pages/SuccessPage/SuccessPage";
import LetterPage from "./Pages/LetterPage/LetterPage";
import JourneyPage from "./Pages/JourneyPage/JourneyPage";
import FinalPage from "./Pages/FinalPage/FinalPage";

function App() {
  return (
    <Router>
      <Routes>

        {/* PAGE 1 */}
        <Route path="/" element={<AskPage />} />

        {/* PAGE 2 */}
        <Route path="/success" element={<SuccessPage />} />

        {/* PAGE 3 */}
        <Route path="/letter" element={<LetterPage />} />

        {/* PAGE 4 */}
        <Route path="/journey" element={<JourneyPage />} />

        {/* FINAL PAGE */}
        <Route path="/final" element={<FinalPage />} />

      </Routes>
    </Router>
  );
}

export default App;