
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useRef } from "react";

const FloatingSphere = () => {
  const ref = useRef(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    ref.current.rotation.y = clock.getElapsedTime() * 0.4;
    ref.current.rotation.x = clock.getElapsedTime() * 0.2;
    ref.current.position.y =
      Math.sin(clock.getElapsedTime()) * 0.3;
  });

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[2.2, 1]} />
      <meshStandardMaterial
        color="#a855f7"
        wireframe
      />
    </mesh>
  );
};

const stats = [
  {
    value: "20+",
    label: "Projects",
  },
  {
    value: "6M",
    label: "Internship",
  },
  {
    value: "MERN",
    label: "Stack",
  },
  {
    value: "2025",
    label: "Graduate",
  },
];

const techStack = [
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "Three.js",
  "Tailwind CSS",
  "Framer Motion",
];

const About = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-black overflow-hidden text-white"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-20 right-10 w-72 h-72 bg-pink-600/20 blur-[150px] rounded-full"></div>

      {/* Grid Effect */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col lg:flex-row items-center gap-16">

        {/* LEFT CONTENT */}
        <div className="flex-1">

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-6xl font-black mb-8"
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              About Me & My Journey
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            I'm a passionate Full Stack Developer currently pursuing
            B.Tech in Computer Science & Engineering. My focus is
            building modern, scalable, and visually engaging web
            applications that combine performance with exceptional
            user experience.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-300 leading-relaxed mb-6"
          >
            During my 6-month internship at Digicoders, I worked on
            real-world projects, collaborated with teams, and gained
            practical experience in developing production-ready
            applications using modern technologies.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg text-gray-300 leading-relaxed mb-8"
          >
            I specialize in the MERN Stack and love creating
            interactive experiences using Three.js, Framer Motion,
            and modern UI/UX principles. My goal is to transform
            ideas into impactful digital products.
          </motion.p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-3 mb-10">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-lg text-purple-300 hover:border-purple-500 transition"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {stats.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -5 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
              >
                <h3 className="text-3xl font-bold text-purple-400">
                  {item.value}
                </h3>

                <p className="text-gray-400 mt-1">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border-l-4 border-purple-500 pl-6"
          >
            <p className="italic text-lg text-purple-200 leading-relaxed">
              "I don't just build websites — I create digital
              experiences that connect creativity, performance,
              and innovation."
            </p>

            <p className="mt-4 text-right text-purple-400 font-bold">
              — Anuruddh
            </p>
          </motion.div>
        </div>

        {/* RIGHT 3D SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex-1 w-full h-[500px]"
        >
          <div className="relative h-full rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_60px_rgba(168,85,247,0.25)]">

            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
              <ambientLight intensity={0.8} />

              <directionalLight
                position={[3, 4, 5]}
                intensity={2}
              />

              <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={1.5}
              />

              <FloatingSphere />
            </Canvas>

            <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-purple-500/10 via-transparent to-pink-500/10" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

