import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="fixed top-0 left-0 w-full bg-slate-950 text-white shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
          Navin Kumar
        </h1>

        <div className="flex items-center gap-8">

          <ul className="hidden md:flex gap-8 font-medium">

            <li><a href="#home" className="hover:text-purple-400">Home</a></li>
            <li><a href="#about" className="hover:text-purple-400">About</a></li>
            <li><a href="#skills" className="hover:text-purple-400">Skills</a></li>
            <li><a href="#projects" className="hover:text-purple-400">Projects</a></li>
            <li><a href="#experience" className="hover:text-purple-400">Experience</a></li>
            <li><a href="#certifications" className="hover:text-purple-400">Certifications</a></li>
            <li><a href="#contact" className="hover:text-purple-400">Contact</a></li>

          </ul>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-slate-800 p-3 rounded-full hover:bg-slate-700 transition"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;

