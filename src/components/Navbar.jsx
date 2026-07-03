import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

                {/* Desktop Menu - 'mr-auto' aur 'ml-8' se links left side shift ho jayenge */}
        <ul className="hidden md:flex gap-8 text-white font-medium ml-8 mr-auto">
          <li>
            <a href="#about" className="hover:text-sky-400 transition duration-300">
              About
            </a>
          </li>
          <li>
            <a href="#projects" className="hover:text-sky-400 transition duration-300">
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-sky-400 transition duration-300">
              Contact
            </a>
          </li>
        </ul>

        {/* Desktop Gmail Button - Yeh extreme right mein dikhega sirf desktop par */}
        <div className="hidden md:block">
          <a 
            href="mailto:ganeshsonirmg18@gmail.com" 
            className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md transition duration-300 font-medium"
          >
            Mail Me
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl z-50"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 absolute top-full left-0 w-full">
          <ul className="flex flex-col items-center py-6 gap-6 text-white">
            <li>
              <a
                href="#about"
                onClick={() => setOpen(false)}
                className="hover:text-sky-400 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                onClick={() => setOpen(false)}
                className="hover:text-sky-400 transition"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="hover:text-sky-400 transition"
              >
                Contact
              </a>
            </li>
            {/* Mobile Gmail Button */}
            <li className="w-full text-center pt-2">
              <a 
                href="mailto:your-email@gmail.com" 
                onClick={() => setOpen(false)}
                className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-md transition duration-300 font-medium w-4/5"
              >
                Gmail
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;