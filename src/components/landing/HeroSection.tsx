import { motion } from "framer-motion";
import { ChevronRight, Play, Users, TrendingUp, MessageCircle } from "lucide-react";
import heroMockup from "@/assets/hero-mockup.jpg";

const easing = [0.2, 0, 0, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const HeroSection = () => (
  <section className="relative pt-40 pb-24 px-4 sm:px-6 overflow-hidden bg-background">
    {/* Subtle gradient orb */}
    <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-gradient-to-br from-brand-blue/8 via-soft-blue/5 to-transparent blur-3xl pointer-events-none" />

    <div className="max-w-7xl mx-auto relative z-10">
      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, ease: easing }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full ring-subtle bg-card text-foreground/70 text-xs font-semibold tracking-wide uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse-soft" />
          Plataforma líder en employee experience
        </motion.div>

        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.1, ease: easing }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6"
        >
          Cultura, comunicación y gestión de personas.{" "}
          <span className="text-gradient-brand">En un solo lugar.</span>
        </motion.h1>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.2, ease: easing }}
          className="text-lg sm:text-xl text-foreground/60 max-w-2xl mx-auto mb-10"
        >
          La plataforma modular que conecta a toda tu organización, humaniza los
          procesos de RR.HH. y transforma la experiencia de cada colaborador.
        </motion.p>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.3, ease: easing }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <motion.a
            href="#cta"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-sm shadow-elevated hover:shadow-hover transition-shadow duration-500"
          >
            Agendar una demo
            <ChevronRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#modules"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-8 py-4 rounded-full bg-card ring-subtle text-foreground font-semibold text-sm hover:ring-subtle-hover transition-all duration-300"
          >
            <Play className="w-4 h-4 text-brand-blue" />
            Explorar módulos
          </motion.a>
        </motion.div>

        <motion.p
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.4, ease: easing }}
          className="text-xs text-foreground/40 mb-16"
        >
          Más de 500 organizaciones confían en Humand
        </motion.p>
      </div>

      {/* Hero mockup */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1, ease: easing }}
        className="relative max-w-5xl mx-auto"
      >
        <div className="relative rounded-3xl sm:rounded-4xl overflow-hidden ring-subtle shadow-elevated">
          <img
            src={heroMockup}
            alt="Humand platform interface showing communication and analytics dashboard"
            className="w-full object-cover"
            loading="eager"
          />
        </div>

        {/* Floating cards */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-4 lg:-left-12 top-1/4 p-4 sm:p-5 bg-card/95 backdrop-blur-xl rounded-2xl ring-subtle shadow-elevated hidden sm:flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center">
            <Users className="w-5 h-5 text-brand-blue" />
          </div>
          <div>
            <p className="text-[10px] text-foreground/50 font-medium">Engagement</p>
            <p className="text-lg font-bold text-foreground">+94.2%</p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -right-4 lg:-right-10 top-1/3 p-4 sm:p-5 bg-card/95 backdrop-blur-xl rounded-2xl ring-subtle shadow-elevated hidden sm:flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-soft-blue/15 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-soft-blue" />
          </div>
          <div>
            <p className="text-[10px] text-foreground/50 font-medium">Adopción</p>
            <p className="text-lg font-bold text-foreground">87%</p>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute right-8 lg:right-16 -bottom-6 p-4 bg-card/95 backdrop-blur-xl rounded-2xl ring-subtle shadow-elevated hidden sm:flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-neutral-warm/20 flex items-center justify-center">
            <MessageCircle className="w-5 h-5 text-neutral-warm" />
          </div>
          <div>
            <p className="text-[10px] text-foreground/50 font-medium">Interacciones/mes</p>
            <p className="text-lg font-bold text-foreground">+12K</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
