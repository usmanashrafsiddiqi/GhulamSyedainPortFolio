import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { projects } from "../data/projectsData";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id == id);

  if (!project) return <div className="p-10 pt-28 text-white">Project not found</div>;

  return (
    <div className="pt-32 pb-20 px-6 md:px-16 min-h-screen bg-gradient-to-br from-[#0a0f1f] via-[#111827] to-[#1f2937] text-white">

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-8 text-center"
      >
        {project.title}
      </motion.h1>

      {/* IMAGE SCROLLER */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="overflow-x-auto whitespace-nowrap py-5 scrollbar-hide"
      >
        <div className="flex gap-6">
          {project.images.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              className="w-72 h-48 sm:w-96 sm:h-64 object-cover rounded-xl shadow-lg"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </motion.div>

      {/* DESCRIPTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-12 max-w-4xl mx-auto leading-relaxed text-lg opacity-90"
      >
        <h2 className="text-3xl font-semibold mb-4">Project Overview</h2>
        <p>{project.description}</p>

        {/* DETAILS LIST */}
        <h2 className="text-3xl font-semibold mt-10 mb-4">What I Did</h2>
        <ul className="list-disc ml-6 space-y-2 text-lg">
          {project.details.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}
