import { motion } from "framer-motion";
import { aboutData } from "../data/mockData";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-8 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Judul section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Tentang<span className="text-purple-400">Saya</span>
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-purple-500 rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          {/* Foto — muncul dari kiri */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-2 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 opacity-25 blur-xl" />
              <img
                src={aboutData.profileImage}
                alt="About me"
                className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-87 rounded-2xl object-cover border-2 border-purple-500/50 shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Teks bio — muncul dari kanan */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 text-center md:text-left"
          >
            <p className="text-slate-300 text-base leading-relaxed">
              {aboutData.bio}
            </p>

            {/* Daftar skill */}
            <div>
              <h3 className="text-white font-semibold text-base md:text-lg mb-4">
                Tech Stack & Skill
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                {aboutData.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="px-4 py-2 bg-slate-800 border border-purple-500/40 text-purple-300 rounded-lg text-sm font-medium cursor-default hover:border-purple-400 hover:bg-slate-700 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
