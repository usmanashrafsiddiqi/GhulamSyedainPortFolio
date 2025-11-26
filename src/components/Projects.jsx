import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { projects } from "../data/projectsData";

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section
      id="projects"
      className="relative py-20 px-10"
      style={{
        backgroundImage: "url('/bg.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Overlay to make text/cards stand out */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold mb-10 text-center text-white">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              onClick={() => navigate(`/project/${p.id}`)}
              className="cursor-pointer shadow-lg bg-white rounded-xl overflow-hidden hover:shadow-2xl transition"
            >
              <img src={p.image} className="h-52 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
