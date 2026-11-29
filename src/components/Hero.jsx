import { motion } from "framer-motion";
import { heroData } from "../data/mockData";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2, // setiap anak muncul selang 0.2 detik
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background gradient blob */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-blue-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl w-full mx-auto px-8 sm:px-12 lg:px-16 py-12 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Teks kiri — center di mobile, left di desktop */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4 md:gap-6 text-center md:text-left order-2 md:order-1"
        >
          <motion.p variants={itemVariants} className="text-purple-400 font-medium text-base md:text-lg">
            {heroData.greeting}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight"
          >
            {heroData.name} <span className="text-3xl md:text-4xl">👋</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-2xl  font-semibold text-purple-400"
          >
            {heroData.title}
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-base leading-relaxed max-w-md mx-auto md:mx-0"
          >
            {heroData.subtitle}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            {/* Tombol utama */}
            <a
              href="#projects"
              className="px-8 py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-600/30 text-base"
            >
              {heroData.ctaPrimary}
            </a>
            {/* Tombol sekunder */}
            <a
              href="#contact"
              className="px-8 py-3.5 border-2 border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 text-base"
            >
              {heroData.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>

        {/* Foto profil — tampil duluan di mobile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex justify-center order-1 md:order-2"
        >
          <div className="relative">
            {/* Ring animasi memutar */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-600 to-blue-500 blur-sm animate-pulse" />
            <img
              src={heroData.profileImage}
              alt="Profile"
              className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-purple-500 shadow-2xl shadow-purple-900/50"
            />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator — hidden di mobile kecil */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 hidden sm:flex"
      >
        <span className="text-slate-500 text-xs">Scroll down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border-2 border-slate-500 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-purple-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
