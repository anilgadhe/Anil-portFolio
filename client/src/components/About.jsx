import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (

    <section id="about" className="py-8">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-screen-2xl mx-auto"
      >
        {/* Section Heading */}
        <div className="mb-8">
          <span className="text-sm font-medium text-blue-500 tracking-widest uppercase">
            Get to know me
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Building ideas into <span className="text-blue-500">real products.</span>
          </h2>
        </div>

        {/* Introduction */}
        <div className="space-y-4 text-gray-600 dark:text-gray-300 leading-8 text-base md:text-lg">
          <p>
            Hey! I'm a <strong className="text-gray-900 dark:text-white">
              Full Stack Developer</strong> and 2025 Computer Science graduate
            who enjoys turning complex ideas into meaningful digital experiences.
          </p>

          <p>
            Currently working at <a href="https://www.compumatrixtechnologies.com/" target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white">
              Compumatrix Technologies</a>, where I build client-facing
            web applications, develop CMS platforms, integrate third-party
            services, and work on scalable backend solutions.
          </p>

          <p>
            From migrating applications to Next.js for better SEO to
            integrating payment systems, identity verification, real-time
            notifications, and multilingual functionality, I enjoy solving
            practical engineering challenges across the full stack.
          </p>

          <p>
            I primarily work with React, Next.js, Node.js, Express,
            MongoDB, and MySQL. I believe in writing maintainable code,
            building intuitive interfaces, and continuously learning
            technologies that help me build better products.
          </p>
        </div>

        {/* Experience Highlights */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-blue-500 text-2xl mb-4">01</div>
            <h3 className="font-semibold text-lg mb-2">
              Full Stack Development
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Building complete web applications with modern frontend
              frameworks, scalable APIs, authentication, and databases.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-blue-500 text-2xl mb-4">02</div>
            <h3 className="font-semibold text-lg mb-2">
              Real-World Integrations
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Working with payment gateways, identity verification,
              SMS services, push notifications, and third-party APIs.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border border-white/10">
            <div className="text-blue-500 text-2xl mb-4">03</div>
            <h3 className="font-semibold text-lg mb-2">
              Performance & Architecture
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              Improving SEO with Next.js, building reusable components,
              optimizing API workflows, and maintaining clean code.
            </p>
          </div>

        </div>
      </motion.div>
    </section>

  );
}
