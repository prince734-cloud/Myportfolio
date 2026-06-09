import { motion as Motion } from "framer-motion";

export default function Portfolio() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 text-gray-800 flex flex-col items-stretch p-8">
      {/* Header Section */}
      <Motion.header
        className="text-center mb-16"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-6xl font-extrabold text-purple-800 mb-4">Prince Yadav</h1>
        <p className="text-xl text-gray-700">B.Tech Student in AI & ML | SQL & DSA Enthusiast</p>
        <p className="text-md text-gray-500 mt-2">Prayagraj, Uttar Pradesh, India • 7897346346 • py8390457@gmail.com</p>
      </Motion.header>

      {/* About Section */}
      <Motion.section
        id="about"
        className="w-full bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-teal-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="text-4xl font-semibold mb-6 text-teal-900">About Me</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          B.Tech student in AI & ML with a strong foundation in Data Structures, DBMS, and OOP. Proficient in C++ and React.js, with a proven ability to solve medium-level DSA problems. Seeking an entry-level opportunity to apply technical skills in software development.
        </p>
      </Motion.section>

      {/* Education Section */}
      <Motion.section
        id="education"
        className="w-full bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-purple-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h2 className="text-4xl font-semibold mb-6 text-purple-900">Education</h2>
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="w-3 h-3 mt-2 bg-purple-600 rounded-full"></div>
            <div>
              <h4 className="text-xl font-semibold text-purple-900">GL Bajaj Institute of Technology and Management</h4>
              <p className="text-gray-700">B.Tech, AI & ML | CGPA: 8.0</p>
              <p className="text-gray-500">2025 - Present</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-3 h-3 mt-2 bg-purple-600 rounded-full"></div>
            <div>
              <h4 className="text-xl font-semibold text-purple-900">Central Board Of Secondary Education</h4>
              <p className="text-gray-700">Class 12th (CBSE) | Percentage: 77%</p>
              <p className="text-gray-500">2021-2022</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-3 h-3 mt-2 bg-purple-600 rounded-full"></div>
            <div>
              <h4 className="text-xl font-semibold text-purple-900">Central Board Of Secondary Education</h4>
              <p className="text-gray-700">Matriculation (CBSE) | Percentage: 76%</p>
              <p className="text-gray-500">2019-2020</p>
            </div>
          </div>
        </div>
      </Motion.section>

      {/* Skills Section */}
      <Motion.section
        id="skills"
        className="w-full bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-pink-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <h2 className="text-4xl font-semibold mb-6 text-pink-800">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {['C++', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'React.js', 'DSA', 'OOP'].map((skill, idx) => (
            <span key={idx} className="bg-pink-100 text-pink-800 px-5 py-3 rounded-xl shadow text-center text-lg">
              {skill}
            </span>
          ))}
        </div>
      </Motion.section>

      {/* Projects Section */}
      <Motion.section
        id="projects"
        className="w-full bg-white/80 backdrop-blur-md shadow-xl rounded-2xl p-10 mb-12 border border-blue-200"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h2 className="text-4xl font-semibold mb-6 text-blue-800">Projects</h2>
        <div className="space-y-6">
          <div className="p-6 bg-blue-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-blue-900">Doc In The Box</h3>
            <p className="text-gray-700 text-lg">Medical Symptom Analysis web app that predicts health conditions from user symptoms and provides preliminary health insights through intelligent decision logic.</p>
            <a href="https://invoice-healthcare-na6i.vercel.app/#landing-page" target="_blank" rel="noreferrer" className="text-blue-700 hover:underline text-lg">
              View live project
            </a>
          </div>
          <div className="p-6 bg-purple-50 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-purple-900">Online Book Store</h3>
            <p className="text-gray-700 text-lg">SQL project designing a relational database for books, users, and orders with normalized tables, constraints, and efficient queries for sales analysis.</p>
          </div>
        </div>
      </Motion.section>

      {/* Contact Section */}
      <Motion.footer
        id="contact"
        className="text-center mt-8 pb-8 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p className="text-gray-700 text-xl mb-3">Let's connect!</p>
        <div className="flex flex-col sm:flex-row sm:justify-center sm:space-x-6 space-y-3 sm:space-y-0">
          <a href="mailto:py8390457@gmail.com" className="text-purple-600 hover:underline text-lg">Email</a>
          <a href="https://github.com/prince734-cloud" target="_blank" rel="noreferrer" className="text-gray-700 hover:underline text-lg">GitHub</a>
          <a href="https://leetcode.com/u/princeyadav789/" target="_blank" rel="noreferrer" className="text-gray-700 hover:underline text-lg">Leetcode</a>
          <a href="https://www.linkedin.com/in/prince-yadav-768064333/" target="_blank" rel="noreferrer" className="text-blue-700 hover:underline text-lg">LinkedIn</a>
        </div>
      </Motion.footer>
    </div>
  );
}
