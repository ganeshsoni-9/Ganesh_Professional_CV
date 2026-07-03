import React from 'react';
// Agar aapke paas react-icons installed nahi hai, toh pehle ye run karein: npm i react-icons
import { FiMail, FiMessageCircle, FiLinkedin, FiGithub, FiArrowUpRight } from 'react-icons/fi';

function Contact() {
  const contactChannels = [
    {
      title: "EMAIL",
      value: "ganeshsonirmg18@gmail.com",
      link: "mailto:ganeshsonirmg18@gmail.com",
      icon: <FiMail className="text-xl text-gray-400" />,
    },
    {
  title: "WHATSAPP",
  value: "+91 8078623915",
  // wa.me/ ke baad direct country code ke saath number daalna hota hai (bina '+' ya spaces ke)
  link: "https://wa.me/918078623915", 
  icon: <FiMessageCircle className="text-xl text-gray-400" />,
},
    {
      title: "LINKEDIN",
      value: "ganeshsoni",
      link: "https://www.linkedin.com/in/ganesh-soni-a45575339/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BxBdvg3%2BVQTOQCEXy2rAlSg%3D%3D",
      icon: <FiLinkedin className="text-xl text-gray-400" />,
    },
    {
      title: "GITHUB",
      value: "@GANESHSONI",
      link: "https://github.com/ganeshsoni-9",
      icon: <FiGithub className="text-xl text-gray-400" />,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-[#0b0b0b] text-white min-h-screen flex flex-col justify-center items-center px-5 py-24 select-none font-sans"
    >
      {/* Header Section */}
      <div className="text-center mb-16">
        <h2 className="text-6xl md:text-8xl font-black tracking-tight uppercase text-[#d1d5db]">
          GET IN TOUCH
        </h2>
        <p className="text-xs md:text-sm tracking-[0.2em] uppercase text-gray-500 mt-4 font-semibold">
          PICK WHICHEVER CHANNEL SUITS YOU
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl px-4">
        {contactChannels.map((channel, index) => (
          <a
            key={index}
            href={channel.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-[#131315] border border-zinc-800 rounded-3xl p-8 flex flex-col justify-between aspect-square transition-all duration-300 hover:border-zinc-700 hover:bg-[#18181b]"
          >
            {/* Top Row: Icon and Arrow */}
            <div className="flex justify-between items-start w-full">
              <div className="p-3 bg-[#1c1c1f] rounded-full flex items-center justify-center border border-zinc-800">
                {channel.icon}
              </div>
              <FiArrowUpRight className="text-xl text-gray-600 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
            </div>

            {/* Bottom Row: Text Details */}
            <div className="mt-auto space-y-2">
              <span className="block text-[10px] tracking-widest text-gray-500 font-bold uppercase">
                {channel.title}
              </span>
              <p className="text-base font-bold text-gray-200 tracking-wide break-words leading-snug">
                {channel.value}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Contact;