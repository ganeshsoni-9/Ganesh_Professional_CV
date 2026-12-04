
import { motion } from "framer-motion";

// First Project - Original Images
import project1 from "../assets/projects/project1.png";
import project2 from "../assets/projects/project2.png";

// Second Project - Latest Images
import project3 from "../assets/project3.png";
import project4 from "../assets/project4.png";
import project5 from "../assets/project5.png";


const projects = [
  {
    number: "01",
    category: "FEATURED",
    tech: "React.js • Node.js • MONGODB • Express.js • FULLSTACK PROJECT",
    title: "EVENTS BOOKING PROJECT",
    live: "https://event-gsbookingzz.netlify.app/",
    images: [project1, project2],
  },
  {
    number: "02",
    category: "FEATURED",
    tech: "React.js • Node.js • MONGODB • Express.js • FULLSTACK PROJECT",
    title: "HOSPITAL MANAGEMENT PROJECT",
    live: "https://inoviqglobal.com/",
    images: [project3, project4, project5],
  },
];


export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#090909] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center text-6xl md:text-8xl font-black uppercase bg-gradient-to-b from-gray-100 to-gray-500 bg-clip-text text-transparent mb-20"
        >
          PROJECT
        </motion.h2>

        {projects.map((project, index) => (
          <motion.div
            key={project.number}
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -6 }}
            className="border border-gray-700 rounded-[40px] p-6 md:p-10 mb-12"
          >

            {/* Project Details */}
            <div className="flex flex-col lg:flex-row justify-between gap-8">

              <div className="flex gap-8">
                <h1 className="text-7xl md:text-8xl font-black text-gray-200 leading-none">
                  {project.number}
                </h1>

                <div>
                  <p className="uppercase text-gray-500 text-sm tracking-widest mb-3">
                    {project.category} • {project.tech}
                  </p>

                  <h3 className="text-3xl md:text-4xl font-bold uppercase">
                    {project.title}
                  </h3>
                </div>
              </div>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-500 px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black duration-300 self-start"
              >
                LIVE PROJECT
              </a>
            </div>

            {/* Project Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

              {project.images.map((image, imageIndex) => (
                <motion.img
                  key={imageIndex}
                  whileHover={{ scale: 1.03 }}
                  src={image}
                  alt={`${project.title} - Screenshot ${imageIndex + 1}`}
                  className={
                    index === 0
                      ? "rounded-3xl w-full h-[450px] object-cover"
                      : `rounded-3xl w-full h-auto object-contain border border-gray-800 ${
                          imageIndex === 2
                            ? "md:col-span-2"
                            : ""
                        }`
                  }
                />
              ))}

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}
