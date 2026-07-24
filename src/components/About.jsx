import { motion } from "framer-motion";

const skills = {
  Languages: ["JavaScript", "Python", "MySQL", "C"],
  "Frameworks & Libraries": [
    "React.js",
    "Node.js",
    "Express.js",
    "Tailwind CSS",
  ],
  "Databases & Tools": ["MongoDB", "MySQL", "Git", "GitHub"],
  "Core Competencies": [
    "REST APIs",
    "Software Development",
  ],
};

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#090909] text-white py-24 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-6xl md:text-8xl font-black uppercase bg-gradient-to-r from-gray-100 to-gray-500 bg-clip-text text-transparent mb-16"
        >
          About Me
        </motion.h2>

        {/* Description */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-xl leading-10 text-gray-300">
            I'm a Computer Science graduate and a passionate
            <span className="text-white font-semibold">
              {" "}
              Full Stack Developer
            </span>{" "}
            with expertise in building modern, responsive, and scalable web applications. I specialize in HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, Tailwind CSS, and also have a strong foundation in Python.
          </p>

          <p className="text-lg text-gray-400 mt-6 leading-9">
            I enjoy transforming ideas into real-world digital solutions by writing clean, efficient, and maintainable code. My focus is on creating user-friendly interfaces, developing robust backend systems, and continuously improving my skills by learning new technologies and industry best practices. I am always excited to take on new challenges, collaborate on innovative projects, and deliver high-quality web applications that make a meaningful impact.
          </p>
        </motion.div>

        {/* Skills */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mt-16 space-y-8"
        >
          {Object.entries(skills).map(([title, items]) => (
            <div
              key={title}
              className="flex flex-col lg:flex-row gap-5 items-start"
            >
              <h3 className="uppercase tracking-widest text-gray-500 font-semibold w-56">
                {title}
              </h3>

              <div className="flex flex-wrap gap-4">
                {items.map((skill) => (
                  <motion.span
                    whileHover={{
                      scale: 1.08,
                    }}
                    key={skill}
                    className="border border-gray-700 rounded-full px-5 py-2 bg-[#111] hover:border-purple-500 hover:text-purple-400 transition"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Buttons */}

        <motion.div
  initial={{ opacity: 0, y: 60 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ delay: .2 }}
  viewport={{ once: true }}
  className="flex justify-center gap-4 mt-16 flex-wrap"
>
  <a
    href="#contact"
    className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-600 via-purple-600 to-orange-500 hover:scale-105 duration-300 font-medium text-sm"
  >
    CONTACT ME
  </a>

  <a
    href="\Ganesh soni CV.pdf.pdf"
    target="_blank"
    className="px-6 py-3 rounded-full border-2 border-white hover:bg-white hover:text-black duration-300 font-medium text-sm"
  >
    RESUME
  </a>
</motion.div>
     </div>
    </section>
  );
}