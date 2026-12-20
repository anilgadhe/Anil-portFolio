import React, { useEffect, useState } from "react";
import pic from "../assets/passport.jpg"
import resume from "../assets/Anil_resume.pdf"
import { motion, AnimatePresence } from "framer-motion";


export default function Hero() {
  const fullName = "Anil Gadhe";
  const [typed, setTyped] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let typingTimeout;
    let cursorInterval;
    let resetTimeout;
    if (typed.length < fullName.length) {
      typingTimeout = setTimeout(() => {
        setTyped(fullName.slice(0, typed.length + 1));
      }, 250);
    } else {
      // After full name is typed, blink cursor for a while, then reset
      cursorInterval = setInterval(() => setShowCursor(c => !c), 700);
      resetTimeout = setTimeout(() => {
        setTyped("");
        setShowCursor(true);
        clearInterval(cursorInterval);
      }, 2000);
    }
    return () => {
      clearTimeout(typingTimeout);
      clearInterval(cursorInterval);
      clearTimeout(resetTimeout);
    };
  }, [typed, fullName.length]);

  return (
    <section id="home" className="pt-0 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight min-h-[72px] flex items-center justify-center">
          <span className="mr-2">Hi, I’m</span>
          <span className="relative inline-flex text-blue-400" style={{ minWidth: '3.5ch', fontFamily: 'monospace' }}>
            {typed}
            <motion.span
              key={showCursor ? 'cursor-on' : 'cursor-off'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
              style={{ display: 'inline-block', width: '0.1ch' }}
            >
              |
            </motion.span>
          </span>
        </h1>

        <p className="mt-5 text-gray-600 dark:text-gray-300 text-lg md:text-xl max-w-3xl mx-auto">
          I build clean, scalable web applications with a focus on performance and delightful UX.
          Full-Stack Developer  — shipping production-ready code.
        </p>

        <div className="mt-8 flex items-center justify-center ">
            <img src={pic} alt="passport" className="ronded rounded-full h-40 w-40"/> 
        </div>

        <div className="mt-10">
          <a href="#projects" className="inline-block px-8 py-3 rounded-full bg-blue-500 hover:bg-blue-600 font-medium">
            View Projects
          </a>
          <a href={resume} download className="ml-4 inline-block px-6 py-3 rounded-lg border dark:border-white border-gray-400  hover:bg-white/4">
            Download CV
          </a>
        </div>
      </motion.div>
    </section>
  );
}
