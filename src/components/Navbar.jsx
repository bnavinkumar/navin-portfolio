import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md transition-all duration-300 ${
        darkMode
          ? "bg-slate-950/90 text-white"
          : "bg-white/90 text-slate-900 shadow-md"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        {/* Logo */}
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
          Navin Kumar
        </h1>

        {/* Right Side */}
        <div className="flex items-center gap-8">

          <ul className="hidden md:flex gap-8 font-medium">

            <li>
              <a
                href="#home"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#skills"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Skills
              </a>
            </li>

            <li>
              <a
                href="#projects"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Projects
              </a>
            </li>

            <li>
              <a
                href="#experience"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Experience
              </a>
            </li>

            <li>
              <a
                href="#certifications"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Certifications
              </a>
            </li>

            <li>
              <a
                href="#contact"
                className={`transition duration-300 hover:text-purple-500 ${
                  darkMode ? "text-white" : "text-slate-800"
                }`}
              >
                Contact
              </a>
            </li>

          </ul>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-3 rounded-full transition-all duration-300 ${
              darkMode
                ? "bg-slate-800 text-yellow-400 hover:bg-slate-700"
                : "bg-slate-200 text-slate-800 hover:bg-slate-300"
            }`}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;