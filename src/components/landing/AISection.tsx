import { motion } from "framer-motion";
import { Cpu, Brain, LineChart, Wand2 } from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const capabilities = [
  { icon: Brain, title: "Análisis de sentimiento", desc: "Entiende cómo se siente tu equipo en tiempo real." },
  { icon: LineChart, title: "Predicción de rotación", desc: "Anticípate a la fuga de talento con datos reales." },
  { icon: Wand2, title: "Automatización inteligente", desc: "Reducí tareas operativas un 40% sin perder cercanía." },
];

const AISection = () => (
  <section id="ai" className="py-28 px-4 sm:px-6 bg-primary text-primary-foreground overflow-hidden relative">
    {/* Gradient background accent */}
    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/10 to-transparent pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-soft-blue/5 to-transparent pointer-events-none" />

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-soft-blue mb-6">
            Inteligencia artificial
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            Humand AI: la capa de inteligencia que tu organización necesita.
          </h2>
          <p className="text-lg text-primary-foreground/50 mb-10 leading-relaxed">
            No es solo automatización. Es una IA diseñada para entender a las
            personas, anticipar necesidades y personalizar cada experiencia dentro
            de tu empresa.
          </p>

          <div className="space-y-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: easing }}
                className="flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-soft-blue/15 flex items-center justify-center flex-shrink-0">
                  <cap.icon className="w-5 h-5 text-soft-blue" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm mb-1">{cap.title}</h4>
                  <p className="text-xs text-primary-foreground/40">{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easing }}
          className="relative flex items-center justify-center"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            {/* Concentric rings */}
            <div className="absolute inset-0 rounded-full border border-primary-foreground/5 animate-orbit" />
            <div className="absolute inset-8 rounded-full border border-primary-foreground/5" style={{ animationDuration: "30s" }} />
            <div className="absolute inset-16 rounded-full border border-primary-foreground/8" />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-brand-blue/30 to-soft-blue/20 flex items-center justify-center backdrop-blur-sm">
                <Cpu className="w-12 h-12 text-soft-blue animate-pulse-soft" />
              </div>
            </div>

            {/* Orbiting dots */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-soft-blue/40" />
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4"
            >
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-brand-blue/50" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AISection;
