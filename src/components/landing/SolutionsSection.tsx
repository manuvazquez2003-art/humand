import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UserCog, Megaphone, Building2, Network } from "lucide-react";
import hrImage from "@/assets/1534.jpg";

const easing = [0.2, 0, 0, 1] as const;

const personas = [
  {
    id: "hr",
    icon: UserCog,
    title: "Líderes de RR.HH.",
    description: "Centralizá la gestión de personas, digitalizá procesos y obtené insights accionables sobre tu equipo — todo desde una plataforma unificada.",
    benefits: ["Gestión integral de procesos", "Analytics de personas", "Automatización operativa"],
  },
  {
    id: "comms",
    icon: Megaphone,
    title: "Comunicación Interna",
    description: "Llegá a cada persona de la organización con contenido relevante y segmentado. Medí el impacto real de tus comunicaciones.",
    benefits: ["Segmentación avanzada", "Métricas de engagement", "Contenido multimedia"],
  },
  {
    id: "directors",
    icon: Building2,
    title: "Directores y C-Level",
    description: "Visibilidad completa de la salud organizacional. Cultura, clima, adopción y desempeño en un solo dashboard ejecutivo.",
    benefits: ["Dashboard ejecutivo", "Indicadores culturales", "ROI medible"],
  },
  {
    id: "distributed",
    icon: Network,
    title: "Equipos distribuidos",
    description: "Conectá oficinas, plantas, retail y campo en una experiencia mobile-first sin barreras tecnológicas.",
    benefits: ["Mobile-first", "Sin requerimientos técnicos", "Acceso universal"],
  },
];

const SolutionsSection = () => {
  const [active, setActive] = useState("hr");
  const current = personas.find((p) => p.id === active)!;

  return (
    <section id="solutions" className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easing }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-blue mb-4">
            Soluciones por rol
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
            Diseñado para quienes lideran personas.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Tabs */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {personas.map((p) => (
              <button
                key={p.id}
                onClick={() => setActive(p.id)}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-left text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  active === p.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-background ring-subtle text-foreground/60 hover:text-foreground"
                }`}
              >
                <p.icon className="w-5 h-5 flex-shrink-0" />
                {p.title}
              </button>
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.4, ease: easing }}
              className="p-8 sm:p-12 rounded-3xl bg-background ring-subtle"
            >
              {current.id === "hr" ? (
                <div className="grid lg:grid-cols-[1.1fr_1.4fr] gap-8 items-center">
                  <div className="max-w-md">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-6">
                      <current.icon className="w-6 h-6 text-brand-blue" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                      {current.title}
                    </h3>
                    <p className="text-foreground/50 leading-relaxed mb-8">
                      {current.description}
                    </p>
                    <div className="space-y-3">
                      {current.benefits.map((b) => (
                        <div key={b} className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                          <span className="text-sm text-foreground/70">{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="hidden lg:flex justify-center">
                    <img
                      src={hrImage}
                      alt="Líderes de RR.HH."
                      className="w-full max-w-xl rounded-3xl shadow-elevated"
                    />
                  </div>
                </div>
              ) : (
                <div className="max-w-lg">
                  <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 flex items-center justify-center mb-6">
                    <current.icon className="w-6 h-6 text-brand-blue" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    {current.title}
                  </h3>
                  <p className="text-foreground/50 leading-relaxed mb-8">
                    {current.description}
                  </p>
                  <div className="space-y-3">
                    {current.benefits.map((b) => (
                      <div key={b} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                        <span className="text-sm text-foreground/70">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
