import { FaEnvelope, FaWhatsapp, FaTwitter } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-20 relative"
      style={{
        background: "linear-gradient(135deg, #7F00FF 0%, #E100FF 50%, #FF7E5F 100%)",
      }}
    >
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <h2 className="text-4xl font-bold mb-14 text-white">Contact</h2>

        <div className="flex items-center justify-center gap-10 text-white text-3xl mb-12">
          {/* Email */}
          <a
            href="mailto:syedain34@gmail.com"
            className="p-6 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 hover:scale-110 transition shadow-lg"
          >
            <FaEnvelope />
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/917051633156"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 hover:scale-110 transition shadow-lg"
          >
            <FaWhatsapp className="text-green-400" />
          </a>

          {/* Twitter */}
          <a
            href="https://x.com/huzaif395727054?t=ID_jwL0B3b_YAKCizg6RBw&s=08"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 hover:scale-110 transition shadow-lg"
          >
            <FaTwitter className="text-blue-400" />
          </a>
        </div>

        {/* Footer Text */}
        <p className="text-white text-lg mt-10">
          © 2025 Ghulam Syedain Farooqi. All rights reserved.
        </p>
      </div>
    </section>
  );
}
