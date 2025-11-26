import { motion } from "framer-motion";

const educationData = [
  {
    id: 1,
    image: "/burnhall.jpg",
    name: "Burn Hall School, Sonwar, Srinagar",
    percentage: "96%",
    year: "2019",
  },
  {
    id: 2,
    image: "/boyshigher.jpg",
    name: "Govt. Boys Hr Sec School, Soura",
    percentage: "95.4%",
    year: "2021",
  },
  {
    id: 3,
    image: "/btech.jpg",
    name: "B.Tech Metallurgical and Materials Engineering",
    year: "2022-2026",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 px-6 md:px-20"
      style={{
        backgroundImage: "url('/edbg.jpg')", // add your background image here
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10">
        <h2 className="text-4xl font-bold text-center mb-14 text-white">Education</h2>

        <div className="flex flex-col gap-8 max-w-4xl mx-auto">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="flex flex-col sm:flex-row items-center bg-white/20 backdrop-blur-md rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              {/* Left Image */}
              <div className="flex-shrink-0">
                <img
                  src={edu.image}
                  alt={edu.name}
                  className="w-full sm:w-48 h-48 object-cover"
                />
              </div>

              {/* Right Content */}
              <div className="p-6 flex-1 text-left text-white">
                <h3 className="text-2xl font-semibold mb-2">{edu.name}</h3>
                <p className="text-lg mb-1">
                  <span className="font-semibold">Percentage:</span> {edu.percentage}
                </p>
                <p className="text-lg">
                  <span className="font-semibold">Year:</span> {edu.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
