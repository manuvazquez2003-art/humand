import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const AnnouncementBar = () => (
  <motion.div
    initial={{ y: -40, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
    className="bg-primary text-primary-foreground py-2.5 px-4 text-center text-xs font-medium tracking-wide"
  >
    <div className="flex items-center justify-center gap-2">
      <Sparkles className="w-3.5 h-3.5 text-soft-blue" />
      <span className="opacity-80">Nuevo:</span>
      <span>Humand AI ya está disponible para todas las organizaciones</span>
      <span className="hidden sm:inline opacity-60">—</span>
      <a href="#ai" className="hidden sm:inline underline underline-offset-2 opacity-80 hover:opacity-100 transition-opacity">
        Descubrí más
      </a>
    </div>
  </motion.div>
);

export default AnnouncementBar;
