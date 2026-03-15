import { motion } from "framer-motion";
import { Globe, Users, Smartphone, Layers, Heart, Zap } from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const values = [
  {
    icon: Globe,
    title: "Conectá a toda la organización",
    description: "Un solo espacio donde oficina, planta, retail y campo se encuentran. Sin barreras, sin silos.",
  },
  {
    icon: Layers,
    title: "Simplificá RR.HH. y comunicación",
    description: "Procesos, formularios y flujos digitalizados en una experiencia limpia y accesible para todos.",
  },
  {
    icon: Heart,
    title: "Fortalecé la cultura",
    description: "Reconocimientos, encuestas, valores y comunidad. Todo lo que construye pertenencia, integrado.",
  },
  {
    icon: Users,
    title: "Mejorá la experiencia del empleado",
    description: "Desde el onboarding hasta el desarrollo: cada interacción diseñada para las personas.",
  },
  {
    icon: Smartphone,
    title: "Llevá todo al teléfono",
    description: "Mobile-first para que cada colaborador acceda desde donde esté, cuando lo necesite.",
  },
  {
    icon: Zap,
    title: "Agregá inteligencia con IA",
    description: "Insights, automatización y personalización que potencian cada decisión de People.",
  },
];

const ValueProposition = () => (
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
          Propuesta de valor
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
          Todo lo que tu equipo necesita.
          <br />
          <span className="text-foreground/40">Nada que no.</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {values.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: easing }}
            className="group p-8 rounded-3xl bg-card ring-subtle hover:shadow-hover transition-all duration-500"
          >
            <div className="w-12 h-12 rounded-2xl bg-background flex items-center justify-center mb-6 group-hover:bg-brand-blue/10 transition-colors duration-500">
              <item.icon className="w-5 h-5 text-foreground/50 group-hover:text-brand-blue transition-colors duration-500" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
            <p className="text-sm text-foreground/50 leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ValueProposition;
