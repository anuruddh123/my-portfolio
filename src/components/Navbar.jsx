import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { HiMenu, HiX } from "react-icons/hi";

const navLinks = ["home", "about", "skills", "projects", "contact"];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl py-3 shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
            : "bg-black/40 backdrop-blur-md py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

          {/* LOGO */}
          <div
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="flex items-center gap-3 cursor-pointer group"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.8 }}
              className="w-11 h-11 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-purple-500/50"
            >
              A
            </motion.div>

            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Anuruddh
              </span>
            </div>
          </div>

          {/* DESKTOP NAV */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link, idx) => (
              <li key={idx} className="relative group">
                <ScrollLink
                  to={link}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  activeClass="text-purple-400"
                  className="cursor-pointer text-gray-300 hover:text-white transition duration-300 capitalize"
                >
                  {link}
                </ScrollLink>

                <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* MOBILE ICON */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <HiX className="text-3xl text-purple-400" />
            ) : (
              <HiMenu className="text-3xl text-purple-400" />
            )}
          </button>
        </div>

        {/* Gradient Border */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 right-0 h-screen w-[280px] bg-[#0d0d0d] backdrop-blur-2xl z-50 border-l border-purple-500/20"
            >
              <div className="flex justify-end p-6">
                <HiX
                  className="text-3xl text-purple-400 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                />
              </div>

              <ul className="flex flex-col gap-8 items-center mt-10 text-lg">
                {navLinks.map((link, idx) => (
                  <ScrollLink
                    key={idx}
                    to={link}
                    spy={true}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-300 hover:text-purple-400 transition capitalize cursor-pointer"
                  >
                    {link}
                  </ScrollLink>
                ))}
              </ul>

              <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-sm text-gray-500">
                © 2026 Anuruddh
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;