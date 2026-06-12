import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "3D Portfolio",
    desc: "3D animated React + Three.js portfolio with immersive UI, smooth transitions and premium visual experience.",
    img: "/img/portfolio1.png",
    link: "#",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "E-Commerce Platform",
    desc: "Complete MERN e-commerce platform with payments, admin dashboard, authentication and modern UX.",
    img: "/img/ecommerce.png",
    link: "https://try-me-frontend.netlify.app/",
    github: "https://github.com/yourusername/ecommerce",
  },
  {
    title: "Real-Time Chat App",
    desc: "Socket.IO powered messaging platform with live chat, authentication and real-time communication.",
    img: "/img/chatlogo.png",
    link: "https://chatapp-1-jim2.onrender.com",
    github: "https://github.com/yourusername/chatapp",
  },
  {
    title: "TechSparks",
    desc: "Premium company website featuring advanced animations, responsive UI and modern branding.",
    img: "/img/mylogo.jpeg",
    link: "https://techsparkspro.netlify.app/",
    github: "https://github.com/yourusername/techsparks",
  },
];

const Projects = () => {
  const [current, setCurrent] = useState(1);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % projects.length);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + projects.length) % projects.length);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="projects"
      className="relative py-32 bg-[#050505] overflow-hidden text-white"
    >
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[180px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="px-5 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-300 text-sm">
            Featured Work
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-black tracking-tight">
            My{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-5 text-gray-400 max-w-2xl mx-auto">
            A collection of premium web applications, SaaS products and modern digital experiences.
          </p>
        </div>

        {/* Counter */}
        <div className="text-center mb-10">
          <span className="text-gray-500 text-lg">
            {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Carousel */}
        <div className="relative w-full flex justify-center items-center perspective-[1800px] h-[600px]">

          {/* Glow */}
          <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-[120px] rounded-full" />

          {projects.map((proj, index) => {
            let distance = index - current;

            if (distance > 2) distance -= projects.length;
            if (distance < -2) distance += projects.length;

            const rotateY = distance * 40;
            const scale = distance === 0 ? 1 : 0.82;
            const translateX = distance * 340;
            const zIndex = 100 - Math.abs(distance);

            const hidden = Math.abs(distance) > 2;

            return (
              <motion.div
                key={index}
                animate={{
                  x: translateX,
                  rotateY,
                  scale,
                  opacity: hidden ? 0 : 1,
                }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ zIndex, transformStyle: "preserve-3d" }}
                className={`
                  absolute
                  w-[360px]
                  min-h-[560px]
                  rounded-[32px]
                  overflow-hidden
                  backdrop-blur-2xl
                  bg-white/[0.04]
                  border border-white/10
                  shadow-[0_20px_80px_rgba(168,85,247,0.15)]
                  hover:shadow-[0_30px_120px_rgba(168,85,247,0.35)]
                  transition-all duration-700 group
                  ${hidden ? "pointer-events-none" : ""}
                `}
              >
                {/* IMAGE */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={proj.img}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6 flex flex-col justify-between min-h-[300px]">
                  <div>
                    <span className="text-xs tracking-[3px] uppercase text-purple-300">
                      Featured Project
                    </span>

                    <h3 className="text-2xl font-bold mt-3">
                      {proj.title}
                    </h3>

                    <p className="text-gray-400 mt-3 leading-relaxed">
                      {proj.desc}
                    </p>
                  </div>

                  {/* BUTTONS */}
                  <div className="mt-6 flex gap-3">
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        flex-1
                        text-center
                        py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-purple-600
                        via-pink-500
                        to-cyan-500
                        font-semibold
                        hover:scale-105
                        transition-all
                      "
                    >
                      Live Demo →
                    </a>

                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        px-5
                        py-3
                        rounded-xl
                        bg-white/5
                        border border-white/10
                        hover:border-purple-500
                        hover:bg-white/10
                        transition-all
                      "
                    >
                      GitHub
                    </a>
                  </div>
                </div>

                {/* Glow bottom */}
                <div className="absolute -bottom-20 left-0 right-0 h-20 bg-purple-500/10 blur-2xl" />
              </motion.div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-center mt-16 gap-5">
          <button
            onClick={prevSlide}
            className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500 transition"
          >
            ◀ Prev
          </button>

          <button
            onClick={nextSlide}
            className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 font-semibold hover:scale-105 transition"
          >
            Next ▶
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;