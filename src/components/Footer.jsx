import {
  FaGithub,
  FaLinkedin,
  FaCode,
} from "react-icons/fa";

const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`py-8 border-t ${
        darkMode
          ? "bg-slate-950 border-slate-800 text-gray-400"
          : "bg-white border-gray-200 text-slate-600"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h3 className="text-xl font-bold text-purple-500">
              Navin Kumar
            </h3>

            <p className="text-sm mt-1">
              Full Stack Developer • Java Developer • MERN Stack
            </p>
          </div>

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com/bnavinkumar"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/bnavinkumar/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://leetcode.com/u/_Navin_17/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-yellow-500 transition"
            >
              <FaCode />
            </a>

          </div>

        </div>

        <div className="text-center mt-8 text-sm">
          © 2026 Navin Kumar. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;

