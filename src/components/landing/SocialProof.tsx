import { motion } from "framer-motion";

const logos = [
  "Globant", "Mercado Libre", "Techint", "YPF", "Despegar",
  "Banco Galicia", "Arcor", "Andreani",
];

const SocialProof = () => (
  <section className="py-20 px-4 sm:px-6 bg-card">
    <div className="max-w-7xl mx-auto">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-xs font-semibold tracking-widest uppercase text-foreground/30 mb-12"
      >
        Empresas que eligen Humand para conectar a sus equipos
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
      >
        {logos.map((name) => (
          <div
            key={name}
            className="text-foreground/20 font-bold text-lg tracking-tight hover:text-foreground/40 transition-colors duration-500 cursor-default"
          >
            {name}
          </div>
        ))}
      </motion.div>
    </div>
  </section>
);

export default SocialProof;
