import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section 
      id="home"
      className="min-h-screen w-full relative flex items-center text-white px-6 sm:px-10"
    >

      {/* Background Image */}
      <img 
        src="/nit.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Layout → Responsive (column on mobile, row on desktop) */}
      <div className="relative w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

        {/* LEFT SIDE TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 text-center md:text-left"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Ghulam Syedain
          </h1>

          <p className="text-lg sm:text-xl leading-relaxed opacity-90 max-w-xl mx-auto md:mx-0">
            I am a B.Tech student specializing in 
            <span className="text-blue-400 font-semibold"> Metallurgical Engineering</span>. 
            Passionate about materials science, research, innovation and solving 
            real-world engineering problems.
          </p>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center"
        >
          <img 
            src="/profile.jpg"
            className="w-40 h-40 sm:w-56 sm:h-56 md:w-64 md:h-64 object-cover rounded-full border-4 border-white shadow-xl"
          />
        </motion.div>

      </div>
    </section>
  );
}
