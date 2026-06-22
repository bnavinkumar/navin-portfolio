import { FaGithub, FaLinkedin, FaCode } from "react-icons/fa";

const Hero = ({ darkMode }) => {
  return (
    <section
      id="home"
      className={`min-h-screen flex items-center ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-20">

        <p className="text-purple-400 text-lg mb-4">
          Hello, I'm
        </p>

        <h1 className="text-6xl md:text-8xl font-extrabold mb-4 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
          Navin Kumar
        </h1>

        <h2
          className={`text-2xl md:text-4xl font-semibold mb-6 ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Java Full Stack Developer
        </h2>

        <p
          className={`max-w-2xl text-lg leading-8 mb-10 ${
            darkMode ? "text-gray-400" : "text-slate-600"
          }`}
        >
          Computer Science Engineering student passionate about Java,
          Full Stack Development, Machine Learning, and solving
          real-world problems through software development.
          Experienced in building web applications, REST APIs,
          and data-driven solutions through internships and projects.
        </p>

        <div className="flex flex-wrap gap-4 mb-10">

          <a
            href="/resume.pdf"
            download
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold transition"
          >
            Download Resume
          </a>

          <a
            href="https://github.com/bnavinkumar"
            target="_blank"
            rel="noreferrer"
            className={`px-6 py-3 rounded-lg border transition ${
              darkMode
                ? "border-white hover:bg-white hover:text-black"
                : "border-slate-900 hover:bg-slate-900 hover:text-white"
            }`}
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/bnavinkumar/"
            target="_blank"
            rel="noreferrer"
            className={`px-6 py-3 rounded-lg border transition ${
              darkMode
                ? "border-white hover:bg-white hover:text-black"
                : "border-slate-900 hover:bg-slate-900 hover:text-white"
            }`}
          >
            LinkedIn
          </a>

          <a
            href="https://leetcode.com/u/_Navin_17/"
            target="_blank"
            rel="noreferrer"
            className="border border-yellow-500 text-yellow-400 px-6 py-3 rounded-lg hover:bg-yellow-500 hover:text-black transition"
          >
            LeetCode
          </a>

        </div>

        <div className="flex gap-8 text-3xl">

          <a
            href="https://github.com/bnavinkumar"
            target="_blank"
            rel="noreferrer"
            className="hover:text-purple-400 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/bnavinkumar/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue-400 transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://leetcode.com/u/_Navin_17/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-yellow-400 transition"
          >
            <FaCode />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Hero;

