import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="relative bg-black text-white px-6 py-16 border-t border-white/10 overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-600/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-pink-600/10 blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-3 gap-12 items-center text-center md:text-left">

        {/* NAME + SCROLL TOP */}
        <div className="space-y-4">
          <h2
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-3xl md:text-4xl font-black cursor-pointer inline-flex items-center gap-2 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent"
          >
            Anuruddh
            <FaArrowUp className="text-sm text-white/70 hover:-translate-y-1 transition" />
          </h2>

          <p className="text-sm text-white/60 leading-relaxed">
            Designed & built with passion using React, Tailwind CSS &
            Framer Motion. Focused on clean UI, animations & performance.
          </p>
        </div>

        {/* SOCIALS */}
        <div className="flex flex-col items-center gap-4">
          <h3 className="text-lg font-semibold text-purple-300">
            Connect With Me
          </h3>

          <div className="flex gap-6 text-2xl">
            <a
              href="https://linkedin.com/"
              target="_blank"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500 hover:scale-110 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500 hover:scale-110 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://instagram.com/"
              target="_blank"
              className="p-3 rounded-full bg-white/5 border border-white/10 hover:border-purple-500 hover:scale-110 transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="space-y-3 text-center md:text-right">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()}{" "}
            <span className="text-purple-400 font-semibold">
              Anuruddh Tiwari
            </span>
          </p>

          <p className="text-sm text-white/50">
            All Rights Reserved • Made with ⚡
          </p>
        </div>
      </div>

      {/* Bottom Glow Line */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent blur-sm" />
    </motion.footer>
  );
};

export default Footer;