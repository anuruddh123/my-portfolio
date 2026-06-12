
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiMongodb,
  SiExpress,
  SiVite,
} from "react-icons/si";

const skills = [
  {
    title: "Frontend",
    emoji: "⚛️",
    items: [
      { name: "HTML", icon: <FaHtml5 />, level: 95 },
      { name: "CSS", icon: <FaCss3Alt />, level: 90 },
      { name: "JavaScript", icon: <FaJsSquare />, level: 92 },
      { name: "React.js", icon: <FaReact />, level: 94 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
    ],
  },
  {
    title: "Backend",
    emoji: "🚀",
    items: [
      { name: "Node.js", icon: <FaNodeJs />, level: 90 },
      { name: "Express.js", icon: <SiExpress />, level: 88 },
      { name: "MongoDB", icon: <SiMongodb />, level: 91 },
      { name: "Vite", icon: <SiVite />, level: 85 },
    ],
  },
  {
    title: "Tools & Extras",
    emoji: "🛠️",
    items: [
      { name: "Git", icon: <FaGitAlt />, level: 90 },
      { name: "GitHub", icon: <FaGithub />, level: 92 },
      { name: "Postman", icon: "📮", level: 85 },
      { name: "Figma", icon: "🎨", level: 80 },
    ],
  },
];

const stats = [
  {
    number: "10+",
    title: "Technologies",
  },
  {
    number: "MERN",
    title: "Stack",
  },
  {
    number: "20+",
    title: "Projects",
  },
  {
    number: "6M",
    title: "Internship",
  },
];

const tags = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Three.js",
  "Tailwind",
  "Git",
  "GitHub",
  "Framer Motion",
  "REST API",
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative w-full min-h-screen bg-black overflow-hidden text-white px-6 py-24"
    >
      {/* Background Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600/20 blur-[150px] rounded-full"></div>

      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-center mb-5">
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>

          <p className="text-center text-gray-400 max-w-2xl mx-auto mb-16">
            Technologies and tools I use to build modern,
            scalable, high-performance digital products.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center"
            >
              <h3 className="text-3xl md:text-4xl font-bold text-purple-400">
                {stat.number}
              </h3>

              <p className="text-gray-400 mt-2">
                {stat.title}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Skill Cards */}
        <div className="grid lg:grid-cols-3 gap-10">
          {skills.map((group, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
            >
              <Tilt
                tiltMaxAngleX={10}
                tiltMaxAngleY={10}
                glareEnable={true}
                glareMaxOpacity={0.15}
                scale={1.02}
                className="
                  relative
                  group
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-6
                  overflow-hidden
                  hover:border-purple-500/50
                  transition-all
                  duration-500
                "
              >
                {/* Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition duration-500" />

                <div className="relative z-10">

                  {/* Card Header */}
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-2xl font-bold">
                      {group.title}
                    </h3>

                    <span className="text-3xl">
                      {group.emoji}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="space-y-6">
                    {group.items.map((item, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="flex items-center gap-3 font-medium">
                            <span className="text-xl text-purple-400">
                              {item.icon}
                            </span>

                            {item.name}
                          </span>

                          <span className="text-sm text-gray-400">
                            {item.level}%
                          </span>
                        </div>

                        <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden border border-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{
                              width: `${item.level}%`,
                            }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1.2,
                            }}
                            className="
                              h-full
                              rounded-full
                              bg-gradient-to-r
                              from-purple-500
                              via-pink-500
                              to-cyan-400
                            "
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>

        {/* Tech Tags */}
        <div className="flex flex-wrap justify-center gap-4 mt-20">
          {tags.map((tag, index) => (
            <motion.span
              key={index}
              whileHover={{
                scale: 1.08,
              }}
              className="
                px-5
                py-2
                rounded-full
                bg-white/5
                border
                border-white/10
                text-purple-300
                backdrop-blur-lg
                cursor-default
              "
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

