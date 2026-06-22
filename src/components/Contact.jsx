import { useState } from "react";
import emailjs from "@emailjs/browser";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaCode,
  FaPhone,
} from "react-icons/fa";

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .send(
        "service_2cw2bu6",
        "template_aty8add",
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "e-gOJOUgH66RJtH7P"
      )
      .then(() => {
        setSuccess(true);

        setFormData({
          name: "",
          email: "",
          message: "",
        });

        setLoading(false);

        setTimeout(() => {
          setSuccess(false);
        }, 4000);
      })
      .catch((error) => {
        console.log(error);
        alert("Failed to send message ❌");
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className={`py-24 ${
        darkMode
          ? "bg-slate-950 text-white"
          : "bg-white text-slate-900"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Let's Connect
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          <div>

            <h3 className="text-3xl font-bold mb-4">
              Get In Touch 🚀
            </h3>

            <p
              className={`mb-8 leading-8 ${
                darkMode
                  ? "text-gray-400"
                  : "text-slate-600"
              }`}
            >
              I'm currently focused on Full Stack Development,
              Java Development, and building real-world software
              solutions. Feel free to connect with me.
            </p>

            <div className="space-y-4">

              <a
                href="mailto:nav77318@gmail.com"
                className={`flex items-center gap-4 p-3 rounded-lg border transition ${
                  darkMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-gray-50 border-gray-200 shadow-md"
                }`}
              >
                <FaEnvelope className="text-purple-500 text-lg" />
                <span>nav77318@gmail.com</span>
              </a>

              <a
                href="tel:+919150421312"
                className={`flex items-center gap-4 p-3 rounded-lg border transition ${
                  darkMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-gray-50 border-gray-200 shadow-md"
                }`}
              >
                <FaPhone className="text-purple-500 text-lg" />
                <span>+91 91504 21312</span>
              </a>

              <a
                href="https://github.com/bnavinkumar"
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-4 p-3 rounded-lg border transition ${
                  darkMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-gray-50 border-gray-200 shadow-md"
                }`}
              >
                <FaGithub className="text-purple-500 text-lg" />
                <span>GitHub Profile</span>
              </a>

              <a
                href="https://www.linkedin.com/in/bnavinkumar/"
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-4 p-3 rounded-lg border transition ${
                  darkMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-gray-50 border-gray-200 shadow-md"
                }`}
              >
                <FaLinkedin className="text-purple-500 text-lg" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href="https://leetcode.com/u/_Navin_17/"
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-4 p-3 rounded-lg border transition ${
                  darkMode
                    ? "bg-slate-800 border-slate-700"
                    : "bg-gray-50 border-gray-200 shadow-md"
                }`}
              >
                <FaCode className="text-purple-500 text-lg" />
                <span>LeetCode Profile</span>
              </a>

            </div>

          </div>

          <form
            onSubmit={sendEmail}
            className="space-y-4"
          >

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              required
              className={`w-full p-4 rounded-lg outline-none border ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-gray-300"
              }`}
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              required
              className={`w-full p-4 rounded-lg outline-none border ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-gray-300"
              }`}
            />

            <textarea
              rows="6"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              required
              className={`w-full p-4 rounded-lg outline-none border ${
                darkMode
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-gray-300"
              }`}
            />

            <div className="flex flex-col gap-3">

              <button
                type="submit"
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>

              {success && (
                <p className="text-green-500 font-medium">
                  ✅ Message sent successfully!
                </p>
              )}

            </div>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;

