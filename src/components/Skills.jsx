import {
  FaBolt,
  FaDatabase,
  FaBrain,
  FaTools,
} from "react-icons/fa";

const Skills = ({ darkMode }) => {
  return (
    <section
      id="skills"
      className={`py-24 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-purple-500 uppercase tracking-[4px] font-semibold mb-4">
          Technical Skills
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mb-16">
          What I <span className="text-purple-500">Work With</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          <div
            className={`p-8 rounded-3xl border transition ${
              darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-gray-50 border-gray-200 shadow-lg"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
              <FaBolt className="text-purple-500 text-2xl" />
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Languages & Frameworks
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="skill-tag">Java</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">HTML5</span>
              <span className="skill-tag">CSS3</span>
              <span className="skill-tag">Tailwind CSS</span>
            </div>
          </div>

          <div
            className={`p-8 rounded-3xl border transition ${
              darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-gray-50 border-gray-200 shadow-lg"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
              <FaDatabase className="text-purple-500 text-2xl" />
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Backend & Database
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">MySQL</span>
              <span className="skill-tag">REST APIs</span>
            </div>
          </div>

          <div
            className={`p-8 rounded-3xl border transition ${
              darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-gray-50 border-gray-200 shadow-lg"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
              <FaBrain className="text-purple-500 text-2xl" />
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Core Concepts
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="skill-tag">DSA</span>
              <span className="skill-tag">OOP</span>
              <span className="skill-tag">Problem Solving</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">Responsive Design</span>
            </div>
          </div>

          <div
            className={`p-8 rounded-3xl border transition ${
              darkMode
                ? "bg-slate-900 border-slate-800"
                : "bg-gray-50 border-gray-200 shadow-lg"
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center mb-6">
              <FaTools className="text-purple-500 text-2xl" />
            </div>

            <h3 className="text-2xl font-bold mb-6">
              Tools & Platforms
            </h3>

            <div className="flex flex-wrap gap-3">
              <span className="skill-tag">GitHub</span>
              <span className="skill-tag">VS Code</span>
              <span className="skill-tag">Postman</span>
              <span className="skill-tag">Vercel</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Skills;
