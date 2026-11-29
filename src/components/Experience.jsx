import { motion } from "framer-motion";
import { experienceData } from "../data/mockData";

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-32 px-8 sm:px-12 lg:px-16 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        {/* Judul section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Pengalaman <span className="text-purple-400">Saya</span>
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-purple-500 rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Garis vertikal */}
          <div className="absolute left-7 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-700 md:-translate-x-1/2" />

          <div className="flex flex-col gap-10 md:gap-14">
            {experienceData.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                // Selang-seling kiri/kanan di desktop, lurus di mobile
                className={`relative flex flex-col md:flex-row md:items-center gap-4 md:gap-0 pl-16 md:pl-0 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
              >
                {/* Kartu konten */}
                <div
                  className={`md:w-[46%] bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-purple-900/20 transition-all duration-300 ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                    }`}
                >
                  <span className="text-purple-400 text-xs font-semibold uppercase tracking-wider">
                    {item.period}
                  </span>
                  <h3 className="text-white font-bold text-lg md:text-xl mt-2">{item.role}</h3>
                  <p className="text-purple-300 font-medium text-sm mt-1 mb-3">{item.company}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>

                {/* Titik dot di garis */}
                <div className="absolute left-7 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-11 h-11 bg-slate-900 border-2 border-purple-500 rounded-full flex items-center justify-center text-lg shadow-lg shadow-purple-900/30 z-10">
                  {item.icon}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
