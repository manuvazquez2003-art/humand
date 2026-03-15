import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import productPostLaptop from "@/assets/product-post-laptop.png";
import productPostHandshake from "@/assets/product-post-handshake.png";

const easing = [0.2, 0, 0, 1] as const;

const benefits = [
  {
    tag: "Comunicación",
    title: "Un canal directo con cada persona de tu organización",
    description: "Feed social corporativo, noticias, encuestas y contenido segmentado. Comunicación que llega, engancha y conecta — desde el CEO hasta la primera línea.",
    image: productPostLaptop,
    alt: "Social feed post with engagement",
  },
  {
    tag: "Acceso universal",
    title: "Donde están tus equipos, está Humand",
    description: "Diseñado mobile-first para las organizaciones con personal distribuido. Salud, retail, logística, industria — cada persona conectada desde su teléfono.",
    image: productPostHandshake,
    alt: "Handshake post showing team connection",
  },
];

const BenefitsSection = () => (
  <section className="py-28 px-4 sm:px-6 bg-card">
    <div className="max-w-7xl mx-auto space-y-16">
      {benefits.map((benefit, i) => (
        <motion.div
          key={benefit.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easing }}
          className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
            i % 2 === 1 ? "lg:direction-rtl" : ""
          }`}
        >
          <div className={`space-y-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
            <span className="inline-block px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold tracking-wide">
              {benefit.tag}
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold text-foreground">
              {benefit.title}
            </h3>
            <p className="text-soft-blue/70 leading-relaxed">
              {benefit.description}
            </p>
            <motion.a
              href="#cta"
              whileHover={{ x: 4 }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue"
            >
              Conocer más
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>

          <div className={`${i % 2 === 1 ? "lg:order-1" : ""}`}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl overflow-hidden ring-subtle shadow-card bg-card p-4"
            >
              <img
                src={benefit.image}
                alt={benefit.alt}
                className="w-full h-auto rounded-2xl"
                loading="lazy"
              />
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

export default BenefitsSection;
