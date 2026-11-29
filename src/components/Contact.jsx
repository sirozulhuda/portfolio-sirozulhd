import { motion } from "framer-motion";
import { FiMail, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";
import { contactData } from "../data/mockData";

// Daftar info kontak yang ditampilkan
const contactItems = [
  {
    icon: FiMail,
    label: "Email",
    value: (d) => d.email,
    href: (d) => `mailto:${d.email}`,
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: () => "linkedin.com/in/sirozulhd",
    href: (d) => d.linkedin,
  },
  {
    icon: FiGithub,
    label: "GitHub",
    value: () => "github.com/sirozulhd",
    href: (d) => d.github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-8 sm:px-12 lg:px-16 bg-slate-900/50">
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
            Hubungi <span className="text-purple-400">Saya</span>
          </h2>
          <div className="mt-3 mx-auto w-16 h-1 bg-purple-500 rounded-full" />
          <p className="mt-4 text-slate-400 text-sm md:text-base max-w-lg mx-auto">
            {contactData.subheading}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
          {/* Form kontak — muncul dari bawah */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-slate-800 border border-slate-700 rounded-2xl p-7 md:p-9 flex flex-col gap-5"
          >
            <h3 className="text-white font-bold text-lg md:text-xl mb-1">
              {contactData.heading}
            </h3>

            {/* Input Nama */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-sm font-medium">Nama</label>
              <input
                type="text"
                placeholder="Nama kamu"
                className="w-full px-5 py-3 bg-slate-900 border border-slate-600 focus:border-purple-500 rounded-xl text-slate-200 placeholder-slate-500 outline-none transition-colors text-sm"
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="email@kamu.com"
                className="w-full px-5 py-3 bg-slate-900 border border-slate-600 focus:border-purple-500 rounded-xl text-slate-200 placeholder-slate-500 outline-none transition-colors text-sm"
              />
            </div>

            {/* Input Pesan */}
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-400 text-sm font-medium">Pesan</label>
              <textarea
                rows={5}
                placeholder="Tulis pesanmu di sini..."
                className="w-full px-5 py-3 bg-slate-900 border border-slate-600 focus:border-purple-500 rounded-xl text-slate-200 placeholder-slate-500 outline-none transition-colors text-sm resize-none"
              />
            </div>

            {/* Tombol kirim dengan animasi hover */}
            <motion.a
              href={`mailto:${contactData.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center justify-center gap-2 py-3.5 mt-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors shadow-lg shadow-purple-900/30 cursor-pointer text-base"
            >
              <FiSend size={18} />
              Kirim Pesan
            </motion.a>
          </motion.div>

          {/* Info kontak */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 md:pt-2"
          >
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Atau hubungi saya langsung melalui platform berikut. Saya akan membalas secepat
              mungkin!
            </p>

            <div className="flex flex-col gap-4">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href(contactData)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 group p-4 rounded-xl hover:bg-slate-800/60 transition-colors"
                >
                  <div className="w-12 h-12 bg-slate-800 border border-slate-700 group-hover:border-purple-500/60 rounded-xl flex items-center justify-center text-purple-400 group-hover:bg-purple-900/30 transition-all shrink-0">
                    <Icon size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-slate-500 text-xs font-medium">{label}</p>
                    <p className="text-slate-200 text-sm font-medium group-hover:text-purple-400 transition-colors truncate">
                      {value(contactData)}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
