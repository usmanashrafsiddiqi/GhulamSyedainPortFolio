import { motion } from "framer-motion";
import { FaFlask, FaCogs, FaChartLine, FaProjectDiagram, FaMicroscope, FaTools, FaLaptopCode, FaFileAlt } from "react-icons/fa";

const skills = [
  { name: "Mechanical Behaviour of Materials", icon: <FaCogs /> },
  { name: "Physical Metallurgy & Phase Transformations", icon: <FaFlask /> },
  { name: "Non-Destructive Testing (UT, RT, PT, MT)", icon: <FaMicroscope /> },
  { name: "Microstructure–Property Correlation", icon: <FaProjectDiagram /> },
  { name: "Metallography, Heat Treatment & Thermomechanical Processing", icon: <FaTools /> },
  { name: "SEM, XRD, EBSD Characterization", icon: <FaMicroscope /> },
  { name: "Mechanical Testing (Tensile, Hardness, Impact)", icon: <FaCogs /> },
  { name: "Simulation & Software Skills", icon: <FaLaptopCode /> },
  { name: "Crystal Plasticity Simulations (DAMASK)", icon: <FaLaptopCode /> },
  { name: "Microstructure Modeling & Reconstruction (Dream3D)", icon: <FaLaptopCode /> },
  { name: "Visualization & Post-Processing (ParaView)", icon: <FaChartLine /> },
  { name: "Image Analysis (ImageJ)", icon: <FaChartLine /> },
  { name: "Data Analysis & Plotting (Python, MATLAB, Origin, Excel)", icon: <FaChartLine /> },
  { name: "Research & Analytical Skills", icon: <FaFlask /> },
  { name: "Experimental design and data interpretation", icon: <FaFileAlt /> },
  { name: "Failure analysis & problem solving", icon: <FaCogs /> },
  { name: "Technical report and scientific writing", icon: <FaFileAlt /> },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 px-6 md:px-20"
      style={{
        background: "linear-gradient(135deg, #6EE7B7 0%, #3B82F6 100%)",
      }}
    >
      <h2 className="text-4xl font-bold mb-14 text-center text-white">Skills</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.05,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.08,
              y: -5,
              transition: { type: "spring", stiffness: 200 },
            }}
            className="relative p-6 rounded-xl flex flex-col items-center justify-center text-white cursor-default shadow-lg
              bg-white/10 backdrop-blur-md border border-white/30
              hover:bg-white/20 hover:shadow-2xl transition-transform duration-300"
          >
            <motion.div
              className="text-4xl mb-4"
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{
                duration: 6 + Math.random() * 4,
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            >
              {skill.icon}
            </motion.div>
            <p className="text-center text-lg font-medium">{skill.name}</p>

            {/* Shiny hover overlay */}
            <span className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/30 via-white/10 to-white/0 opacity-0 hover:opacity-50 transition-opacity duration-300 pointer-events-none"></span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
