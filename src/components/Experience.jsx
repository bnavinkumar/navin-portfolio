const experiences = [
  {
    company: "Codtech IT Solutions",
    role: "Software Development Intern",
    duration: "Dec 2025 - Jan 2026",
    icon: "💻",
    description:
      "Developed a Library REST API using Flask with CRUD operations and built a real-time collaborative notes application using Flask-SocketIO and WebSockets.",
  },

  {
    company: "Synovers",
    role: "Java Programming Intern",
    duration: "Nov 2025 - Dec 2025",
    icon: "☕",
    description:
      "Gained hands-on experience in Java fundamentals, OOP concepts, exception handling, collections framework, and problem-solving.",
  },

  {
    company: "Ether Infotech",
    role: "Machine Learning Intern",
    duration: "Jul 2024 - Aug 2024",
    icon: "🤖",
    description:
      "Built a Car Price Prediction model using Machine Learning algorithms and gained practical experience in supervised learning techniques.",
  },
];

const Experience = ({ darkMode }) => {
  return (
    <section
      id="experience"
      className={`py-24 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-purple-500 uppercase tracking-[4px] font-semibold mb-4">
          Experience
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mb-16">
          Professional Journey
        </h2>

        <div className="space-y-8">

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`p-8 rounded-3xl border transition duration-300 hover:-translate-y-2 ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-gray-50 border-gray-200 shadow-lg"
              }`}
            >

              <div className="flex items-start gap-6">

                <div className="text-5xl">
                  {exp.icon}
                </div>

                <div className="flex-1">

                  <h3 className="text-2xl font-bold">
                    {exp.role}
                  </h3>

                  <p className="text-purple-400 font-medium mt-1">
                    {exp.company}
                  </p>

                  <p
                    className={`mt-2 mb-4 ${
                      darkMode
                        ? "text-gray-500"
                        : "text-slate-500"
                    }`}
                  >
                    {exp.duration}
                  </p>

                  <p
                    className={`leading-7 ${
                      darkMode
                        ? "text-gray-300"
                        : "text-slate-600"
                    }`}
                  >
                    {exp.description}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;

