"use client";

import { useState } from "react";

export default function Portfolio() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "bg-black text-white" : "bg-white text-black"}>
      {/* Navbar */}
      <nav className="flex justify-between items-center max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold">Shubham Kumar</h1>
        <div className="flex gap-6 items-center">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <button
            onClick={() => setDark(!dark)}
            className="border px-4 py-1 rounded"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-28 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Hi, I'm <span className="text-blue-500">Shubham Kumar</span>
          </h2>

          <h3 className="text-2xl md:text-3xl font-semibold mb-6">
            Full Stack Web Developer (MERN Stack)
          </h3>

          <p className="max-w-2xl mx-auto text-lg opacity-80">
            I create modern, responsive and scalable web applications with clean
            UI and powerful backend systems.
          </p>

          <p className="mt-6 font-semibold text-blue-500">
            Currently looking for Internship / Junior Developer opportunities.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-6">
            <a
              href="#projects"
              className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-lg font-semibold shadow-lg"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download
              className="border border-blue-500 hover:bg-blue-500 hover:text-white transition px-8 py-3 rounded-lg font-semibold"
            >
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mt-8 text-sm">
            <a href="https://github.com/developerShubham-code" target="_blank">GitHub</a>
            <a href="https://linkedin.com/in/shubham-kumar-822b853ba" target="_blank">LinkedIn</a>
            <a href="mailto:shubhamkumar73399918@gmail.com">Email</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto py-20 px-6">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-extrabold mb-4">About Me</h3>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center md:justify-start">
            <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-blue-500">
              <img
                src="https://via.placeholder.com/300"
                alt="Shubham Kumar"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-lg leading-relaxed mb-6">
              Hello! I'm <span className="font-semibold text-blue-500">Shubham Kumar</span>, a passionate Full Stack Web Developer who loves building modern and scalable web applications.
            </p>

            <p className="leading-relaxed mb-6">
              I specialize in the MERN stack and focus on creating responsive UI with strong backend logic. As a fresher, I bring dedication, fast learning ability and a growth mindset.
            </p>

            <p className="leading-relaxed">
              My mission is to contribute to impactful projects and continuously improve my skills as a professional developer.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-gray-900 py-20 px-6 text-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Full Stack Skills</h3>

          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-500">Frontend</h4>
              <p>HTML, CSS, JavaScript, React, Tailwind CSS, Responsive Design</p>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-500">Backend</h4>
              <p>Node.js, Express.js, REST APIs, Authentication</p>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4 text-blue-500">Database & Tools</h4>
              <p>MongoDB, Mongoose, Git, GitHub, Postman</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-gray-800 py-20 px-6 text-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Projects</h3>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Project 1 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 1</h4>
              <p className="mb-4">
                Full stack MERN application with authentication and REST API.
              </p>

              <div className="flex gap-8">
                <a
                  href="https://github.com/developerShubham-code/Full-Stack-Project"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 2</h4>
              <p className="mb-4">
                Bootstrap Responsive React frontend application with dynamic UI.
              </p>

              <div className="flex gap-8">


                <a
                  href="https://github.com/developerShubham-code/BOOTSTRAP-RESTRORENT-WEBSITE-/blob/main/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 3</h4>
              <p className="mb-4">
                Myntra Resposive Project.
              </p>

              <div className="flex gap-8">


                <a
                  href="https://github.com/developerShubham-code/MYNTRA-RESPONSIVE-PROJECT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Project 4 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 4</h4>
              <p className="mb-4">
                To-Do-App Project.
              </p>

              <div className="flex gap-8">
                <a
                  href="https://github.com/developerShubham-code/TO-DO-APP-PROJECT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Project 5 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 5</h4>
              <p className="mb-4">
                Blinkit Responsive Project.
              </p>

              <div className="flex gap-8">
                <a
                  href="https://github.com/developerShubham-code/BLINKIT-PROJECT-RESPONSIVE-PROJECT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Project 6 */}
            <div className="p-6 border rounded">
              <h4 className="text-xl font-semibold mb-3">Project 6</h4>
              <p className="mb-4">
                FIGMA PROJECT.
              </p>

              <div className="flex gap-8">
                <a
                  href="https://github.com/developerShubham-code/FIGMA-PROJECT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border px-4 py-2 rounded hover:bg-gray-700"
                >
                  GitHub
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-extrabold mb-6">Let's Work Together</h3>
          <p className="text-lg opacity-80 mb-12">
            I am open to Internship, Junior Developer roles and freelance opportunities.
            If you have a project or opportunity, feel free to reach out.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl shadow-xl border bg-white/5 backdrop-blur">
              <h4 className="text-xl font-semibold text-blue-500 mb-3">Email</h4>
              <a
                href="mailto:shubhamkumar73399918@gmail.com"
                className="hover:underline break-all"
              >
                shubhamkumar73399918@gmail.com
              </a>
            </div>

            <div className="p-8 rounded-2xl shadow-xl border bg-white/5 backdrop-blur">
              <h4 className="text-xl font-semibold text-blue-500 mb-3">Phone</h4>
              <a className="hover:underline">
                +91 7339991800
              </a>
            </div>
          </div>

          <div className="mt-12">
            <a
              href="mailto:shubhamkumar73399918@gmail.com"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-semibold shadow-lg transition"
            >
              Send Message
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t">
        {new Date().getFullYear()} Shubham Kumar
      </footer>
    </div>
  );
}
