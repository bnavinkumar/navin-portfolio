const About = ({ darkMode }) => {
  return (
    <section
      id="about"
      className={`py-24 ${
        darkMode
          ? "bg-slate-900 text-white"
          : "bg-gray-50 text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        <div className="mb-16">
          <p className="text-purple-500 uppercase tracking-[4px] font-semibold mb-4">
            About Me
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            Who <span className="text-purple-500">I Am</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div
            className={`p-8 rounded-2xl border ${
              darkMode
                ? "bg-slate-800 border-slate-700"
                : "bg-white border-gray-200 shadow-lg"
            }`}
          >
            <p
              className={`text-lg leading-9 ${
                darkMode ? "text-gray-300" : "text-slate-600"
              }`}
            >
              Final-year Computer Science and Engineering student at
              <span
                className={`font-semibold ${
                  darkMode ? "text-white" : "text-slate-900"
                }`}
              >
                {" "}SNS College of Technology
              </span>
              with a strong interest in software development,
              problem solving, and modern web technologies.

              <br /><br />

              Through internships, academic projects, and continuous
              learning, I have gained hands-on experience in Java,
              Python, React.js, REST APIs, databases, and modern
              development practices.

              <br /><br />

              Currently focused on building industry-ready skills in
              Full Stack Development, Java Development, Cloud
              Technologies, and scalable software systems while
              preparing for software development opportunities.
            </p>

            <div className="mt-8">
              <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium">
                ● Open To Opportunities
              </span>
            </div>
          </div>

          <div className="space-y-4">

            <div
              className={`p-5 rounded-xl flex justify-between ${
                darkMode
                  ? "bg-slate-800"
                  : "bg-white shadow-md"
              }`}
            >
              <span className="text-gray-400">College</span>
              <span className="font-semibold">
                SNS College of Technology
              </span>
            </div>

            <div
              className={`p-5 rounded-xl flex justify-between ${
                darkMode
                  ? "bg-slate-800"
                  : "bg-white shadow-md"
              }`}
            >
              <span className="text-gray-400">Degree</span>
              <span className="font-semibold">
                B.E Computer Science & Engineering
              </span>
            </div>

            <div
              className={`p-5 rounded-xl flex justify-between ${
                darkMode
                  ? "bg-slate-800"
                  : "bg-white shadow-md"
              }`}
            >
              <span className="text-gray-400">CGPA</span>
              <span className="font-semibold text-green-500">
                8.84 / 10
              </span>
            </div>

            <div
              className={`p-5 rounded-xl flex justify-between ${
                darkMode
                  ? "bg-slate-800"
                  : "bg-white shadow-md"
              }`}
            >
              <span className="text-gray-400">Career Focus</span>
              <span className="font-semibold text-right">
                Full Stack • MERN Stack • Java Full Stack
              </span>
            </div>

            <div
              className={`p-5 rounded-xl flex justify-between ${
                darkMode
                  ? "bg-slate-800"
                  : "bg-white shadow-md"
              }`}
            >
              <span className="text-gray-400">Exploring</span>
              <span className="font-semibold text-right">
                AI/ML • Cloud • DevOps
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
