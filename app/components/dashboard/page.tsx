"use client";
import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  SiTensorflow,
  SiPytorch,
  SiPython,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiKeras,
  SiOpencv,
  SiJupyter,
  SiDocker,
  SiFastapi,
  SiHuggingface,
  SiGooglecolab,
} from "react-icons/si";
import smoothscroll from "smoothscroll-polyfill";

export default function DashboardPage() {
  useEffect(() => {
    smoothscroll.polyfill();
  }, []);
  return (
    <div className="relative min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 bg-linear-to-bl from-blue-400/30 to-transparent opacity-60 blur-3xl animate-pulse"></div>
      <div
        className="pointer-events-none absolute top-20 left-0 w-96 h-96 bg-linear-to-br from-indigo-400/30 to-transparent opacity-60 blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-20 w-96 h-96 bg-linear-to-tl from-violet-400/30 to-transparent opacity-60 blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      />
      <div
        className="pointer-events-none absolute bottom-20 left-0 w-96 h-96 bg-linear-to-tr from-blue-400/30 to-transparent opacity-60 blur-3xl animate-pulse"
        style={{ animationDelay: "1.5s" }}
      />

      {/* Hero */}
      <section className="relative max-w-6xl mx-auto px-6 pt-26 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-blue-100/80 backdrop-blur-sm text-blue-700 font-medium px-5 py-2 rounded-full mb-6 border border-blue-200/50"
        >
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          <b>Muhammad Akhdaan</b>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold bg-linear-to-r from-blue-900 via-indigo-800 to-violet-900 bg-clip-text text-transparent leading-tight mb-6"
        >
          AI Engineer &<br />
          Machine Learning
          <br />
          Enthusiast
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto text-lg text-slate-600 mb-12 leading-relaxed"
        >
          I build intelligent systems using Machine Learning, Deep Learning, and
          Natural Language Processing to solve real-world problems and turn data
          into meaningful insights.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <a
            href="#projects"
            className="group bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 font-medium"
          >
            View AI Projects
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
          <a
            href="#contact"
            className="bg-white/80 backdrop-blur-sm hover:bg-white border-2 border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-700 px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 font-medium"
          >
            Contact Me
          </a>
        </motion.div>
      </section>

      {/* Skills - Infinite Carousel */}
      <section className="relative py-16 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            {/* linear overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-slate-50 via-blue-50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-indigo-50 via-blue-50 to-transparent z-10 pointer-events-none"></div>

            <div className="flex overflow-hidden">
              <motion.div
                className="flex gap-4 pr-4"
                animate={{
                  x: [0, -1400],
                }}
                transition={{
                  x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 25,
                    ease: "linear",
                  },
                }}
              >
                {/* First set */}
                {[
                  {
                    name: "TensorFlow",
                    icon: SiTensorflow,
                    color: "text-orange-500",
                  },
                  { name: "PyTorch", icon: SiPytorch, color: "text-red-500" },
                  { name: "Python", icon: SiPython, color: "text-blue-500" },
                  {
                    name: "Scikit-learn",
                    icon: SiScikitlearn,
                    color: "text-orange-400",
                  },
                  { name: "Pandas", icon: SiPandas, color: "text-purple-600" },
                  { name: "NumPy", icon: SiNumpy, color: "text-blue-400" },
                  { name: "Keras", icon: SiKeras, color: "text-red-600" },
                  { name: "OpenCV", icon: SiOpencv, color: "text-green-500" },
                  {
                    name: "Jupyter",
                    icon: SiJupyter,
                    color: "text-orange-500",
                  },
                  { name: "Docker", icon: SiDocker, color: "text-blue-500" },
                  { name: "FastAPI", icon: SiFastapi, color: "text-teal-500" },
                  {
                    name: "Hugging Face",
                    icon: SiHuggingface,
                    color: "text-yellow-500",
                  },
                  {
                    name: "Google Colab",
                    icon: SiGooglecolab,
                    color: "text-yellow-500",
                  },
                ].map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={`first-${idx}`}
                      className="flex items-center gap-3 bg-white/60 backdrop-blur-sm text-slate-700 px-5 py-3 rounded-full text-sm font-medium border border-slate-200 hover:border-blue-300 hover:bg-white transition-all duration-300 cursor-default min-w-fit shadow-sm"
                    >
                      <Icon className={`text-xl ${tech.color}`} />
                      <span className="whitespace-nowrap">{tech.name}</span>
                    </div>
                  );
                })}

                {/* Duplicate set for seamless loop */}
                {[
                  {
                    name: "TensorFlow",
                    icon: SiTensorflow,
                    color: "text-orange-500",
                  },
                  { name: "PyTorch", icon: SiPytorch, color: "text-red-500" },
                  { name: "Python", icon: SiPython, color: "text-blue-500" },
                  {
                    name: "Scikit-learn",
                    icon: SiScikitlearn,
                    color: "text-orange-400",
                  },
                  { name: "Pandas", icon: SiPandas, color: "text-purple-600" },
                  { name: "NumPy", icon: SiNumpy, color: "text-blue-400" },
                  { name: "Keras", icon: SiKeras, color: "text-red-600" },
                  { name: "OpenCV", icon: SiOpencv, color: "text-green-500" },
                  {
                    name: "Jupyter",
                    icon: SiJupyter,
                    color: "text-orange-500",
                  },
                  { name: "Docker", icon: SiDocker, color: "text-blue-500" },
                  { name: "FastAPI", icon: SiFastapi, color: "text-teal-500" },
                  {
                    name: "Hugging Face",
                    icon: SiHuggingface,
                    color: "text-yellow-500",
                  },
                  {
                    name: "Google Colab",
                    icon: SiGooglecolab,
                    color: "text-yellow-500",
                  },
                ].map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={`second-${idx}`}
                      className="flex items-center gap-3 bg-white/60 backdrop-blur-sm text-slate-700 px-5 py-3 rounded-full text-sm font-medium border border-slate-200 hover:border-blue-300 hover:bg-white transition-all duration-300 cursor-default min-w-fit shadow-sm"
                    >
                      <Icon className={`text-xl ${tech.color}`} />
                      <span className="whitespace-nowrap">{tech.name}</span>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-blue-900 to-indigo-900 bg-clip-text text-transparent mb-4">
            Selected Projects
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Explore some of my recent work in artificial intelligence and
            machine learning
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "NLP Sentiment Analyzer",
              desc: "Advanced sentiment analysis using transformer models to classify customer feedback with 94% accuracy",
            },
            {
              title: "Computer Vision System",
              desc: "Real-time object detection and tracking system built with YOLO and deployed on edge devices",
            },
            {
              title: "Recommendation Engine",
              desc: "Collaborative filtering system processing millions of interactions to personalize user experience",
            },
          ].map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="group bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 hover:border-blue-200 cursor-pointer"
            >
              <div className="w-full h-48 bg-linear-to-br from-blue-400 via-indigo-400 to-violet-400 rounded-2xl mb-6 overflow-hidden relative">
                <motion.div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-16 h-16 bg-white/30 rounded-full backdrop-blur-sm flex items-center justify-center"
                  >
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </motion.div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {project.desc}
              </p>
              <span className="inline-flex items-center text-blue-600 text-sm font-medium group-hover:gap-2 transition-all">
                Learn more
                <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative max-w-4xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-linear-to-br from-blue-600 to-indigo-700 rounded-3xl p-12 md:p-16 text-center text-white shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-blue-100 mb-10 text-lg max-w-2xl mx-auto">
            Interested in collaborating on AI projects or have an innovative
            idea in mind? I'd love to hear from you.
          </p>

          <motion.a
            href="mailto:makhdaan7@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-10 py-5 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-lg"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Get in Touch
          </motion.a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative text-center text-slate-500 text-sm pb-10 pt-8">
        <p className="mb-4">
          © 2024 Akhdaan. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex justify-center gap-6">
          <a href="#" className="hover:text-blue-600 transition-colors">
            GitHub
          </a>
          <a href="#" className="hover:text-blue-600 transition-colors">
            LinkedIn
          </a>
          <a href="#" className="hover:text-blue-600 transition-colors">
            Twitter
          </a>
        </div>
      </footer>
    </div>
  );
}
