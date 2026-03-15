import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const easing = [0.2, 0, 0, 1] as const;

const testimonials = [
  {
    quote: "Humand transformó la forma en que nos conectamos como organización. La adopción fue inmediata y el impacto en cultura, medible desde el primer mes.",
    name: "María Fernández",
    role: "Directora de People & Culture",
    company: "Empresa de Retail — +8.000 colaboradores",
    image: testimonial1,
  },
  {
    quote: "Por primera vez tenemos visibilidad real de cómo se siente nuestro equipo. La plataforma es intuitiva, elegante y nuestros líderes la adoptaron sin resistencia.",
    name: "Carlos Mendoza",
    role: "VP de Recursos Humanos",
    company: "Empresa de Logística — +5.000 colaboradores",
    image: testimonial2,
  },
  {
    quote: "Buscábamos una herramienta que conectara nuestras 40 sedes. Humand no solo lo logró, sino que potenció nuestra cultura de reconocimiento como nunca antes.",
    name: "Laura Ortega",
    role: "Gerenta de Comunicación Interna",
    company: "Empresa de Salud — +12.000 colaboradores",
    image: testimonial3,
  },
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials" className="py-28 px-4 sm:px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easing }}
          className="text-center mb-16"
        >
          <p className="text-xs font-semibold tracking-widest uppercase text-brand-blue mb-4">
            Testimonios
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Quienes nos eligen, lo cuentan mejor.
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: easing }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-8 ring-2 ring-brand-blue/20">
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="w-full h-full object-cover"
                />
              </div>
              <blockquote className="text-xl sm:text-2xl font-medium text-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
                "{testimonials[current].quote}"
              </blockquote>
              <div>
                <p className="font-semibold text-foreground">{testimonials[current].name}</p>
                <p className="text-sm text-foreground/50">{testimonials[current].role}</p>
                <p className="text-xs text-foreground/30 mt-1">{testimonials[current].company}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-background ring-subtle flex items-center justify-center text-foreground/40 hover:text-foreground transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? "bg-brand-blue w-6" : "bg-foreground/15"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-background ring-subtle flex items-center justify-center text-foreground/40 hover:text-foreground transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
