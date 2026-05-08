/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Programs from "./pages/Programs";
import Trainers from "./pages/Trainers";
import Membership from "./pages/Membership";
import ExerciseGuide from "./pages/ExerciseGuide";
import ChatBot from "./components/ChatBot";

export default function App() {
  return (
    <Router shadow-root="true">
      <div className="min-h-screen bg-black text-[#e5e2e1] font-sans flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/exercises" element={<ExerciseGuide />} />
            <Route path="/contact" element={<div className="py-24 px-6 text-center text-4xl font-bold">CONTACT PAGE COMING SOON</div>} />
          </Routes>
        </main>
        <Footer />
        <ChatBot />
      </div>
    </Router>
  );
}
