import { Link } from "react-scroll";
import { motion } from "framer-motion";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = ["home", "projects", "skills", "education", "contact"];

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full backdrop-blur-md bg-black/30 text-white shadow-lg z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          Ghulam Syedain Farooqi
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg font-medium">
          {navItems.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={700}
              offset={-80}
              className="cursor-pointer hover:text-blue-400 transition"
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <button 
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:hidden mt-4 flex flex-col gap-6 text-lg font-medium bg-black/40 p-6 rounded-lg"
        >
          {navItems.map((item) => (
            <Link
              key={item}
              to={item}
              smooth={true}
              duration={700}
              offset={-70}
              className="cursor-pointer hover:text-blue-400 transition"
              onClick={() => setOpen(false)} // closes menu after click
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
