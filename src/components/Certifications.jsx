import { FaPython } from "react-icons/fa";

const certifications = [
  {
    icon: "☁️",
    title: "Microsoft Azure AI Fundamentals",
    issuer: "Microsoft",
  },
  {
    icon: "🤖",
    title: "Databricks Generative AI Fundamentals",
    issuer: "Databricks",
  },
  {
    icon: "📊",
    title: "Databricks Advanced Machine Learning Operations",
    issuer: "Databricks",
  },
  {
    icon: <FaPython className="text-5xl text-blue-500" />,
    title: "IBM Machine Learning with Python",
    issuer: "IBM",
  },
  {
    icon: "⚛️",
    title: "PrepInsta Full Stack Web Development",
    issuer: "MERN Stack",
  },
];

const Certifications = ({ darkMode }) => {
  return (
    <section
      id="certifications"
      className={`py-24 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-50 text-slate-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-purple-500 uppercase tracking-[4px] font-semibold mb-4">
          Certifications
        </p>

        <h2 className="text-5xl md:text-6xl font-bold mb-16">
          Learning & <span className="text-purple-500">Achievements</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`p-8 rounded-3xl border transition duration-300 hover:-translate-y-2 ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-gray-200 shadow-lg"
              }`}
            >
              <div className="mb-6 flex items-center justify-center h-14">
                {cert.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {cert.title}
              </h3>

              <p
                className={`mb-6 ${
                  darkMode
                    ? "text-gray-400"
                    : "text-slate-600"
                }`}
              >
                {cert.issuer}
              </p>

              <div className="text-purple-500 font-medium">
                Certified ✓
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;