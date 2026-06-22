import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    icon: "🌾",
    title: "AgriPredict",
    description:
      "Agricultural prediction platform leveraging machine learning and data analytics to visualize trends and generate predictive insights.",
    tech: ["Python", "Pandas", "Scikit-Learn", "ML"],
    github: "https://github.com/bnavinkumar/AgriPredict",
    demo: "#",
  },

  {
    icon: "🛒",
    title: "Add To Cart App",
    description:
      "Responsive e-commerce application featuring dynamic cart management, Context API state handling, and modern React architecture.",
    tech: ["React", "JavaScript", "Context API", "Vite"],
    github: "https://github.com/bnavinkumar/Add-to-cart-with-react",
    demo: "#",
  },

  {
    icon: "☕",
    title: "Coffee Shop Website",
    description:
      "Modern responsive business website designed with clean UI, smooth navigation, and mobile-first development practices.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/bnavinkumar/Coffee-shop-website",
    demo: "#",
  },
];

const Projects = ({ darkMode }) => {
  return (
    <section
      id="projects"
      className={`py-24 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-purple-500 uppercase tracking-[4px] font-semibold mb-4">
          Featured Projects
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mb-16">
          What I've <span className="text-purple-500">Built</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className={`p-8 flex flex-col rounded-3xl border transition duration-300 hover:-translate-y-2 ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-gray-200 shadow-lg"
              }`}
            >

              <div className="flex justify-between items-center mb-6">

                <div className="text-5xl">
                  {project.icon}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-purple-400 hover:text-purple-300"
                >
                  <FaExternalLinkAlt />
                </a>

              </div>

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p
                className={`leading-7 mb-6 ${
                  darkMode
                    ? "text-gray-400"
                    : "text-slate-600"
                }`}
              >
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">

                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="skill-tag"
                  >
                    {item}
                  </span>
                ))}

              </div>

              <div className="flex gap-4 mt-auto">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold"
                >
                  <FaGithub />
                  GitHub
                </a>

                {project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 font-semibold"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                )}

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;

