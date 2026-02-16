import { motion } from "framer-motion";
import { Users, Heart, Eye } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Seguidores",
    description: "Aumenta tu comunidad con seguidores reales y activos que interactúan con tu contenido.",
    gradient: "from-primary to-secondary",
  },
  {
    icon: Heart,
    title: "Likes",
    description: "Potencia el engagement de tus publicaciones con likes genuinos que impulsan el algoritmo.",
    gradient: "from-secondary to-primary",
  },
  {
    icon: Eye,
    title: "Visualizaciones",
    description: "Multiplica el alcance de tus vídeos y stories con visualizaciones orgánicas de calidad.",
    gradient: "from-primary to-accent",
  },
];

const ServicesGrid = () => {
  return (
    <section id="servicios" className="py-24 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--gradient-glow)", opacity: 0.5 }}
      />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Nuestros <span className="gradient-text">Servicios</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Todo lo que necesitas para hacer crecer tus redes sociales de forma profesional y segura.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group gradient-border rounded-xl p-8 card-hover cursor-pointer"
              style={{ background: "var(--gradient-card)" }}
            >
              <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-6 bg-muted group-hover:glow-effect transition-all">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section >
  );
};

export default ServicesGrid;
