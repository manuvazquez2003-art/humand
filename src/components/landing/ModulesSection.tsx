import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare, Users, Target, Award, BarChart3, Gift,
  FileText, UserPlus, Newspaper, MessagesSquare, Calendar, Star,
} from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const categories = [
  { id: "all", label: "Todos" },
  { id: "comm", label: "Comunicación" },
  { id: "hr", label: "Gestión" },
  { id: "culture", label: "Cultura" },
];

const modules = [
  { icon: MessageSquare, name: "Comunicación Interna", desc: "Feed social, noticias y contenido segmentado", cat: "comm" },
  { icon: MessagesSquare, name: "Chat", desc: "Mensajería instantánea entre personas y equipos", cat: "comm" },
  { icon: Newspaper, name: "Noticias", desc: "Canal editorial para toda la organización", cat: "comm" },
  { icon: Calendar, name: "Eventos", desc: "Agenda corporativa y gestión de actividades", cat: "comm" },
  { icon: Users, name: "Gestión de RR.HH.", desc: "Procesos, solicitudes y flujos digitalizados", cat: "hr" },
  { icon: FileText, name: "Documentos", desc: "Recibos, contratos y archivos centralizados", cat: "hr" },
  { icon: Gift, name: "Beneficios", desc: "Marketplace de beneficios exclusivos", cat: "hr" },
  { icon: UserPlus, name: "Onboarding", desc: "Bienvenidas memorables y automatizadas", cat: "hr" },
  { icon: Target, name: "Objetivos", desc: "OKRs y metas alineadas a la estrategia", cat: "culture" },
  { icon: BarChart3, name: "Desempeño", desc: "Evaluaciones modernas y feedback continuo", cat: "culture" },
  { icon: Star, name: "Reconocimientos", desc: "Reconocimiento entre pares y celebraciones", cat: "culture" },
  { icon: Award, name: "Cultura", desc: "Valores, gamificación y sentido de pertenencia", cat: "culture" },
];

const ModulesSection = () => {
  const [active, setActive] = useState("all");

  const filtered = active === "all" ? modules : modules.filter((m) => m.cat === active);

  return (
    <section id="modules" className="py-28 px-4 sm:px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easing }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-blue mb-4">
            Ecosistema modular
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-foreground mb-4">
            Activá solo lo que necesitás.
          </h2>
          <p className="text-foreground/50 max-w-xl mx-auto">
            Un ecosistema flexible donde cada módulo se integra sin fricciones. Escalá cuando estés listo.
          </p>
        </motion.div>

        {/* Filter pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                active === cat.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card ring-subtle text-foreground/50 hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((mod) => (
              <motion.div
                key={mod.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: easing }}
                className="group p-6 rounded-2xl bg-card ring-subtle hover:shadow-card transition-all duration-500 cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center mb-4 group-hover:bg-brand-blue/10 transition-colors duration-500">
                  <mod.icon className="w-5 h-5 text-foreground/40 group-hover:text-brand-blue transition-colors duration-500" />
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-1">{mod.name}</h4>
                <p className="text-xs text-foreground/40 leading-relaxed">{mod.desc}</p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default ModulesSection;
