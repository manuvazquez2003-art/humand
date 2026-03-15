import { motion } from "framer-motion";
import { Cpu, Brain, LineChart, Wand2, Activity, Sparkles, TrendingUp } from "lucide-react";

const easing = [0.2, 0, 0, 1] as const;

const capabilities = [
  { icon: Brain, title: "Análisis de sentimiento", desc: "Entiende cómo se siente tu equipo en tiempo real." },
  { icon: LineChart, title: "Predicción de rotación", desc: "Anticípate a la fuga de talento con datos reales." },
  { icon: Wand2, title: "Automatización inteligente", desc: "Reducí tareas operativas un 40% sin perder cercanía." },
];

/* Animated bar chart component */
const AnimatedBarChart = () => {
  const bars = [
    { height: 40, delay: 0, label: "Ene" },
    { height: 65, delay: 0.1, label: "Feb" },
    { height: 50, delay: 0.2, label: "Mar" },
    { height: 80, delay: 0.3, label: "Abr" },
    { height: 70, delay: 0.4, label: "May" },
    { height: 95, delay: 0.5, label: "Jun" },
  ];

  return (
    <div className="flex items-end gap-2 h-28">
      {bars.map((bar, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: `${bar.height}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: bar.delay, ease: easing }}
            className="w-5 rounded-t-md bg-gradient-to-t from-brand-blue/60 to-soft-blue/80"
          />
          <span className="text-[9px] text-primary-foreground/30">{bar.label}</span>
        </div>
      ))}
    </div>
  );
};

/* Animated donut chart */
const AnimatedDonut = () => (
  <div className="relative w-24 h-24">
    <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
      <circle cx="18" cy="18" r="14" fill="none" stroke="hsl(224 78% 74% / 0.15)" strokeWidth="3" />
      <motion.circle
        cx="18" cy="18" r="14" fill="none"
        stroke="hsl(224 78% 74% / 0.7)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="88"
        initial={{ strokeDashoffset: 88 }}
        whileInView={{ strokeDashoffset: 22 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: easing }}
      />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1 }}
        className="text-lg font-bold text-soft-blue"
      >
        75%
      </motion.span>
      <span className="text-[8px] text-primary-foreground/30">Adopción</span>
    </div>
  </div>
);

/* Animated line graph */
const AnimatedLineGraph = () => (
  <div className="relative w-full h-20">
    <svg viewBox="0 0 200 60" className="w-full h-full" preserveAspectRatio="none">
      <motion.path
        d="M0,50 C30,45 40,30 60,35 C80,40 90,15 120,20 C150,25 160,10 180,8 L200,5"
        fill="none"
        stroke="hsl(224 78% 74% / 0.6)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
      <motion.path
        d="M0,50 C30,45 40,30 60,35 C80,40 90,15 120,20 C150,25 160,10 180,8 L200,5 L200,60 L0,60 Z"
        fill="url(#lineGradient)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.3 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: 0.5 }}
      />
      <defs>
        <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="hsl(224 78% 74%)" />
          <stop offset="100%" stopColor="hsl(224 78% 74% / 0)" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

/* Data node network */
const DataNodes = () => {
  const nodes = [
    { x: 20, y: 20, size: 6 },
    { x: 80, y: 15, size: 4 },
    { x: 50, y: 50, size: 8 },
    { x: 15, y: 75, size: 5 },
    { x: 85, y: 70, size: 5 },
    { x: 50, y: 85, size: 4 },
  ];

  const connections = [
    [0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 5],
  ];

  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      {connections.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="hsl(224 78% 74% / 0.2)"
          strokeWidth="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.15 }}
        />
      ))}
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x} cy={node.y} r={node.size / 2}
          fill="hsl(224 78% 74% / 0.4)"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
        />
      ))}
      {/* Animated pulse on center node */}
      <motion.circle
        cx={50} cy={50} r={6}
        fill="none"
        stroke="hsl(224 78% 74% / 0.3)"
        strokeWidth="1"
        animate={{ r: [6, 14, 6], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  );
};

const AISection = () => (
  <section id="ai" className="py-28 px-4 sm:px-6 bg-primary text-primary-foreground overflow-hidden relative">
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
          <p className="text-lg text-soft-blue/60 mb-10 leading-relaxed">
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
                  <p className="text-xs text-soft-blue/40">{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI visual - enriched */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easing }}
          className="relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-md">
            {/* Central orb with rings */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto">
              <div className="absolute inset-0 rounded-full border border-primary-foreground/5 animate-orbit" />
              <div className="absolute inset-8 rounded-full border border-primary-foreground/5" style={{ animationDuration: "30s" }} />
              <div className="absolute inset-16 rounded-full border border-primary-foreground/8" />

              {/* Data node network overlay */}
              <div className="absolute inset-4">
                <DataNodes />
              </div>

              {/* Center icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-blue/30 to-soft-blue/20 flex items-center justify-center backdrop-blur-sm">
                  <Cpu className="w-10 h-10 text-soft-blue animate-pulse-soft" />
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

            {/* Floating mini-charts around the orb */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-4 p-4 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/5"
            >
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-3 h-3 text-soft-blue" />
                <span className="text-[10px] text-soft-blue/60 font-medium">Engagement</span>
              </div>
              <AnimatedBarChart />
            </motion.div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-8 -left-4 p-4 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/5"
            >
              <AnimatedDonut />
            </motion.div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-12 -right-8 p-3 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/5 w-40"
            >
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="w-3 h-3 text-soft-blue" />
                <span className="text-[10px] text-soft-blue/60 font-medium">Retención</span>
              </div>
              <AnimatedLineGraph />
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-8 -left-8 p-3 rounded-2xl bg-primary-foreground/5 backdrop-blur-sm border border-primary-foreground/5"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-soft-blue" />
                <div>
                  <p className="text-[10px] text-soft-blue/60">Predicciones</p>
                  <p className="text-sm font-bold text-soft-blue">+340</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AISection;
