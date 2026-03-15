import { motion } from "framer-motion";
import { ChevronRight, ArrowUpRight } from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const CTASection = () => (
  <section id="cta" className="py-32 px-4 sm:px-6 bg-background relative overflow-hidden">
    {/* Subtle background gradient */}
    <div className="absolute inset-0 bg-gradient-to-b from-background via-brand-blue/3 to-background pointer-events-none" />

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: easing }}
      className="max-w-3xl mx-auto text-center relative z-10"
    >
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
        ¿Listo para transformar la experiencia de tu equipo?
      </h2>
      <p className="text-lg text-foreground/50 mb-10 max-w-xl mx-auto">
        Conversá con nuestro equipo y descubrí cómo Humand puede potenciar tu
        organización desde el primer día.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <motion.a
          href="#"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base shadow-elevated hover:shadow-hover transition-shadow duration-500"
        >
          Hablar con un especialista
          <ChevronRight className="w-5 h-5" />
        </motion.a>
        <motion.a
          href="#"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 px-10 py-4 rounded-full text-foreground/60 hover:text-foreground font-semibold text-base transition-colors duration-300"
        >
          Ver casos de éxito
          <ArrowUpRight className="w-4 h-4" />
        </motion.a>
      </div>
    </motion.div>
  </section>
);

export default CTASection;
