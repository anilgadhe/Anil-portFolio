import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";
import Education from "./components/Education.jsx";
import {ToastContainer ,toast} from "react-toastify"
import TextFlippingBoardDemo from "./components/Typing.jsx";

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.remove("light");
      root.classList.add("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="min-h-screen transition-colors duration-500">
      <ToastContainer position="top-center"/>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="w-full px-4 sm:px-6 lg:px-10 2xl:px-12">
        <div className="flex flex-col-reverse items-center gap-8 lg:flex-row lg:gap-10">
          <div className="w-full min-w-0 lg:flex-1">
            <Hero />
          </div>
          <div className="w-full max-w-[320px] sm:max-w-sm lg:w-[48%] lg:max-w-none">
            <TextFlippingBoardDemo />
          </div>
        </div>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
