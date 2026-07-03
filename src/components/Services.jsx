import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "FULL-STACK WEB DEVELOPMENT",
    desc: "Building scalable, secure, and modern web applications using the MERN Stack with expertise in MySQL, MongoDB, and Python, while delivering high-performance, responsive, and user-friendly solutions"
  },
  {
    number: "02",
    title: "BACKEND & API ENGINEERING",
    desc: "Developing and integrating secure, scalable, and efficient RESTful APIs using Node.js and Express.js, with hands-on experience in API handling, database integration, authentication, and seamless frontend-backend communication"
  },
  {
    number: "03",
    title: "DATABASE ARCHITECTURE & MANAGEMENT",
    desc: "Building efficient and scalable database solutions using MySQL and MongoDB, with experience in database design, query optimization, CRUD operations, and secure data management for modern web applications."
  },
  {
    number: "04",
    title: "VERSION CONTROL & COLLABORATION",
    desc: "Managing project workflows using Git and GitHub, collaborating with teams, tracking changes, and maintaining organized development pipelines.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-white text-black py-24 px-6"
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center text-6xl md:text-8xl font-black uppercase mb-20 tracking-tight"
        >
          SERVICES
        </motion.h2>

        {/* Services List */}
        <div>
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{ x: 8 }}
              className="border-t border-gray-300 py-10 flex flex-col md:flex-row gap-8 md:gap-12"
            >
              {/* Number */}
              <div className="md:w-36">
                <h1 className="text-6xl md:text-8xl font-black leading-none">
                  {service.number}
                </h1>
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold uppercase mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-8 max-w-2xl">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Bottom Line */}
          <div className="border-t border-gray-300"></div>
        </div>
      </div>
    </section>
  );
}