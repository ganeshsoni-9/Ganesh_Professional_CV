import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-50">

      {/* Rotating Circle */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        className="w-36 h-36 rounded-full border-4 border-yellow-400 flex items-center justify-center"
      >
        {/* Moving Logo */}
        <motion.h1
          animate={{ y: [0, -15, 0] }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
          className="text-4xl font-bold text-white"
        >
          GS
        </motion.h1>
      </motion.div>

      {/* Percentage */}
      <h1 className="text-5xl font-bold text-white mt-10">
        {progress}%
      </h1>

      <p className="text-gray-400 tracking-[6px] mt-4">
        INITIALIZING EXPERIENCE
      </p>
    </div>
  );
}

export default Loader;
