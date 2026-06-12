import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowDown,
} from "react-icons/fa";

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black overflow-hidden text-white pt-[110px]"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/20 blur-[180px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-110px)]">
          
          {/* VIDEO SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >
            <motion.video
              controls
              playsInline
              preload="auto"
              poster="/img/video-thumb.jpg"
              className="
                w-full
                max-w-[700px]
                rounded-[24px]
                object-cover
                shadow-[0_0_80px_rgba(168,85,247,0.25)]
              "
              whileHover={{ scale: 1.02 }}
            >
              <source src="/img/intro.mp4" type="video/mp4" />
            </motion.video>
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
  className="relative"
>
  {/* Badge */}
  <motion.div
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className="mb-8"
  >
    <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>

      <span className="uppercase tracking-[4px] text-xs text-purple-300 font-medium">
        Available For  Work
      </span>
    </div>
  </motion.div>

  {/* Small Intro */}
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.3 }}
    className="uppercase tracking-[6px] text-gray-500 text-sm mb-4"
  >
    Full Stack Developer
  </motion.p>

  {/* Heading */}
  <motion.h1
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
    className="
      text-5xl
      md:text-7xl
      xl:text-[88px]
      font-black
      leading-[0.9]
      tracking-[-3px]
    "
  >
    Welcome 
    <br />

    <span className="relative">
      <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
        to My
      </span>

      <div className="absolute -bottom-2 left-0 w-full h-5 bg-purple-500/20 blur-xl"></div>
    </span>

    <br /> 

    Portfolio
  </motion.h1>

  {/* Name */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.6 }}
    className="mt-6"
  >
    <span className="text-white text-2xl md:text-3xl font-bold">
      Hi, I'm{" "}
    </span>

    <span className="text-purple-300 text-2xl md:text-3xl font-bold">
      Anuruddh Tiwari
    </span>
  </motion.div>

  {/* Typewriter */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8 }}
    className="
      mt-5
      text-xl
      md:text-3xl
      font-semibold
      min-h-[60px]
      text-transparent
      bg-gradient-to-r
      from-purple-400
      via-pink-400
      to-cyan-400
      bg-clip-text
    "
  >
    <Typewriter
      words={[
        "MERN Stack Developer",
        "Frontend Engineer",
        "React Specialist",
        "Full Stack Developer",
        "UI / UX Enthusiast",
      ]}
      loop
      cursor
      cursorStyle="|"
      typeSpeed={70}
      deleteSpeed={40}
      delaySpeed={1800}
    />
  </motion.div>

  {/* Description */}
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1 }}
    className="
      mt-8
      text-gray-300
      text-lg
      leading-relaxed
      max-w-xl
    "
  >
    I craft modern web applications that blend performance,
    scalability and stunning user experiences. My passion is
    transforming ideas into premium digital products using
    React, Node.js, MongoDB and innovative UI design.
  </motion.p>

  {/* Stats */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.1 }}
    className="flex gap-8 mt-10 flex-wrap"
  >
    <div>
      <h3 className="text-3xl font-bold text-white">20+</h3>
      <p className="text-gray-500 text-sm">Projects Built</p>
    </div>

    <div>
      <h3 className="text-3xl font-bold text-white">MERN</h3>
      <p className="text-gray-500 text-sm">Stack Expert</p>
    </div>

    <div>
      <h3 className="text-3xl font-bold text-white">6M+</h3>
      <p className="text-gray-500 text-sm">Internship Exp.</p>
    </div>
  </motion.div>

  {/* Buttons */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.2 }}
    className="flex flex-wrap gap-5 mt-12"
  >
    <a
      href="#contact"
      className="
        group
        px-8
        py-4
        rounded-2xl
        bg-gradient-to-r
        from-purple-600
        via-pink-500
        to-cyan-500
        font-semibold
        text-white
        hover:scale-105
        transition-all
        duration-300
        shadow-[0_10px_40px_rgba(168,85,247,0.4)]
      "
    >
      🚀 Let's Work Together
    </a>

    <a
      href="/img/mycv.pdf"
      download
      className="
        px-8
        py-4
        rounded-2xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        hover:bg-white/10
        transition-all
        duration-300
      "
    >
      📄 Download Resume
    </a>
  </motion.div>

  {/* Socials */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1.4 }}
    className="flex gap-4 mt-12"
  >
    {[FaGithub, FaLinkedin, FaInstagram].map((Icon, i) => (
      <a
        key={i}
        href="#"
        className="
          group
          w-14
          h-14
          rounded-2xl
          bg-white/5
          border
          border-white/10
          backdrop-blur-xl
          flex
          items-center
          justify-center
          text-lg
          hover:border-purple-500
          hover:-translate-y-2
          transition-all
          duration-300
        "
      >
        <Icon className="group-hover:text-purple-400 transition" />
      </a>
    ))}
  </motion.div>
</motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="flex justify-center mt-12"
        >
          <FaArrowDown className="text-purple-400 text-2xl" />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;