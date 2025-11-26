import { motion } from "framer-motion";

export default function BigHero() {
  return (
    <section
      id="bighero"
      className="relative w-full h-[80vh] flex items-center justify-center text-white"
    >

      {/* Background Image */}
      <motion.img
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        src="/roorkee.jpg"        // <-- change to your image
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Soft overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative max-w-3xl text-center px-4"
      >
        <h2 className="text-5xl font-bold mb-4">
          Welcome to My Portfolio
        </h2>

        <p className="text-xl opacity-90">
          Exploring creativity, engineering, and innovation through projects,
          skills, and real-world learning.
        </p>
      </motion.div>
    </section>
  );
}
