import { TypeAnimation } from "react-type-animation"
import { motion } from "framer-motion"
import profile from "../assets/images/profile.png"

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute w-125 h-125 bg-cyan-500/20 blur-[120px] rounded-full top-0"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-cyan-400 text-xl mb-4">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Rahul Kumar
          </h1>

          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              2000,
              "React Developer",
              2000,
              "Java Backend Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-2xl md:text-4xl text-zinc-300"
          />

          <p className="text-zinc-400 mt-6 max-w-xl leading-relaxed text-lg">
            I create modern, scalable, and beautiful web applications
            using React, Spring Boot, MERN Stack, and APIs.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a
              href="#projects"
              className="bg-cyan-400 text-black px-7 py-3 rounded-2xl font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="/src/assets/resume/resume.pdf"
              download
              className="border border-cyan-400 px-7 py-3 rounded-2xl hover:bg-cyan-400 hover:text-black transition"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <div className="w-[320px] h-80 rounded-full overflow-hidden border-4 border-cyan-400 shadow-2xl shadow-cyan-500/20">
            <img
              src={profile}
              alt="Profile"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;