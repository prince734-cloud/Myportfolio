import React from "react"; 
import { motion } from "framer-motion";

export default function Portfolio() { return ( <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-800 flex flex-col items-center p-8"> {/* Header Section */} <motion.header className="text-center mb-16" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} > <h1 className="text-6xl font-extrabold text-purple-800 mb-4">Prince Yadav</h1> <p className="text-xl text-gray-700">Software Engineering Student | Frontend Developer</p> </motion.header>

{/* Academics Section */}
  <motion.section
    id="academics"
    className="w-full max-w-4xl bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-purple-200"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
  >
    <h2 className="text-4xl font-semibold mb-6 text-purple-900">Academics</h2>
    <div className="space-y-6">
      {/* College */}
      <div className="flex items-start space-x-4">
        <div className="w-3 h-3 mt-2 bg-purple-600 rounded-full"></div>
        <div>
          <h4 className="text-xl font-semibold text-purple-900">GL Bajaj Institute of Technology and Management</h4>
          <p className="text-gray-700">B.Tech, AI & ML | CGPA: 8.0</p>
          <p className="text-gray-500">2025 - Present</p>
        </div>
      </div>

      {/* School */}
      <div className="flex items-start space-x-4">
        <div className="w-3 h-3 mt-2 bg-purple-600 rounded-full"></div>
        <div>
          <h4 className="text-xl font-semibold text-purple-900">Central Board Of Secondary Education</h4>
          <p className="text-gray-700">Higher Secondary | Percentage: 76%</p>
          <p className="text-gray-500">2021-2022</p>
        </div>
      </div>
    </div>
  </motion.section>

  {/* Skills Section */}
  <motion.section
    id="skills"
    className="w-full max-w-4xl bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-pink-200"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.4 }}
  >
    <h2 className="text-4xl font-semibold mb-6 text-pink-800">Skills</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
      {['React', 'Tailwind CSS', 'JavaScript', 'DSA', 'Git & GitHub', 'Node.js'].map((skill, idx) => (
        <span key={idx} className="bg-pink-100 text-pink-800 px-5 py-3 rounded-xl shadow text-center text-lg">
          {skill}
        </span>
      ))}
    </div>
  </motion.section>

  {/* Projects Section */}
  <motion.section
    id="projects"
    className="w-full max-w-4xl bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-blue-200"
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.6 }}
  >
    <h2 className="text-4xl font-semibold mb-6 text-blue-800">Projects</h2>
    <div className="space-y-6">
      <div className="p-6 bg-blue-50 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-blue-900">Portfolio Website</h3>
        <p className="text-gray-700 text-lg">This very website, built with React, Tailwind CSS, and Framer Motion.</p>
      </div>
      <div className="p-6 bg-purple-50 rounded-xl shadow">
        <h3 className="text-xl font-semibold text-purple-900">DSA Practice</h3>
        <p className="text-gray-700 text-lg">Collection of solved data structures and algorithms problems in C++.</p>
      </div>
    </div>
  </motion.section>

  {/* Contact Section */}
  <motion.footer
    id="contact"
    className="text-center mt-8 pb-8 w-full"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8, delay: 0.8 }}
  >
    <p className="text-gray-700 text-xl mb-3">Let's connect!</p>
    <div className="flex space-x-6 justify-center">
      <a href="py8390457@gmail.com" className="text-purple-600 hover:underline text-lg">Email</a>
      <a href="https://github.com/prince734-cloud" target="_blank" rel="noreferrer" className="text-gray-700 hover:underline text-lg">GitHub</a>
       <a href="https://leetcode.com/u/princeyadav789/" target="_blank" rel="noreferrer" className="text-gray-700 hover:underline text-lg">Leetcode</a>
      <a href="https://www.linkedin.com/in/prince-yadav-768064333/" target="_blank" rel="noreferrer" className="text-blue-700 hover:underline text-lg">LinkedIn</a>
    </div>
  </motion.footer>
</div>

); }