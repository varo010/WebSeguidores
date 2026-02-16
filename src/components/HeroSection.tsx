import { motion } from "framer-motion";
import { ArrowDown, Sparkles, TrendingUp, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none"
        style={{ background: "var(--gradient-glow)" }}
      />

      <div className="container relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted text-sm text-muted-foreground border border-border">
            <Sparkles className="w-4 h-4 text-primary" />
            Crecimiento real en Instagram
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight mb-6 max-w-4xl mx-auto"
        >
          Impulsa tu{" "}
          <span className="gradient-text">presencia social</span>{" "}
          al siguiente nivel
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Seguidores reales, likes auténticos y visualizaciones orgánicas
          para tu perfil de Instagram. Resultados visibles en 24-72 horas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#packs"
            className="px-8 py-3.5 rounded-lg font-semibold text-primary-foreground glow-effect transition-transform hover:scale-105"
            style={{ background: "var(--gradient-primary)" }}
          >
            Ver Packs
          </a>
          <a
            href="#servicios"
            className="px-8 py-3.5 rounded-lg font-semibold text-foreground border border-border hover:bg-muted transition-colors"
          >
            Nuestros Servicios
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto"
        >
          {[
            { icon: TrendingUp, value: "+10M", label: "Seguidores entregados" },
            { icon: Zap, value: "24h", label: "Entrega rápida" },
            { icon: Sparkles, value: "99%", label: "Satisfacción" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12"
        >
          <a href="#servicios">
            <ArrowDown className="w-6 h-6 text-muted-foreground mx-auto animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
