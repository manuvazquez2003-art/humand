import { motion } from "framer-motion";
import { Smartphone, Puzzle, Heart, Shield } from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const diffs = [
  { icon: Puzzle, title: "Integrada, no fragmentada", desc: "Un ecosistema donde comunicación, cultura y gestión se potencian mutuamente — no herramientas sueltas." },
  { icon: Smartphone, title: "Mobile-first real", desc: "Diseñada desde el teléfono para el 80% que no tiene escritorio. Acceso universal sin fricción." },
  { icon: Heart, title: "Tecnología con humanidad", desc: "Detrás de cada feature hay una decisión de diseño pensada en las personas, no solo en el proceso." },
  { icon: Shield, title: "Enterprise-ready", desc: "Seguridad, escalabilidad y compliance listos para organizaciones de cualquier tamaño e industria." },
];

const DifferentiatorsSection = () => (
  <section className="py-28 px-4 sm:px-6 bg-background">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: easing }}
        className="text-center mb-20"
      >
        <p className="text-xs font-semibold tracking-widest uppercase text-brand-blue mb-4">
          Por qué Humand
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
          No es otro software de RR.HH.
        </h2>
        <p className="text-foreground/50 max-w-xl mx-auto">
          Es una experiencia integrada, móvil y humana. Diseñada para cómo trabajan las organizaciones hoy.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-6">
        {diffs.map((d, i) => (
          <motion.div
            key={d.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: easing }}
            className="group p-8 sm:p-10 rounded-3xl bg-card ring-subtle hover:shadow-hover transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-2xl bg-background flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors duration-500">
              <d.icon className="w-5 h-5 text-foreground/40 group-hover:text-brand-blue transition-colors duration-500" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">{d.title}</h3>
            <p className="text-sm text-foreground/50 leading-relaxed">{d.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default DifferentiatorsSection;
