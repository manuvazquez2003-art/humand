import { motion } from "framer-motion";

const easing = [0.2, 0, 0, 1] as const;

const outcomes = [
  { metric: "Menos fricción", description: "Procesos digitalizados que eliminan burocracia y simplifican la gestión diaria." },
  { metric: "Más conexión", description: "Equipos que se sienten parte, informados y escuchados — sin importar dónde estén." },
  { metric: "Mayor adopción", description: "Una experiencia tan intuitiva que la adopción ocurre de forma natural y sostenida." },
  { metric: "Mejor experiencia", description: "Cada interacción diseñada para que trabajar sea más simple, humano y gratificante." },
];

const OutcomesSection = () => (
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
          Impacto real
        </p>
        <h2 className="text-3xl sm:text-5xl font-bold text-foreground">
          Resultados que se sienten.
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {outcomes.map((item, i) => (
          <motion.div
            key={item.metric}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: easing }}
            className="p-8 rounded-3xl bg-card ring-subtle text-center"
          >
            <h3 className="text-xl font-bold text-gradient-brand mb-3">
              {item.metric}
            </h3>
            <p className="text-sm text-foreground/50 leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default OutcomesSection;
