import { motion } from "framer-motion";
import { MessageCircle, Instagram } from "lucide-react";

const WHATSAPP_NUMBER = "34642404305";

const ContactSection = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("¡Hola! Me gustaría información sobre vuestros servicios de Social Media.")}`;

  return (
    <section id="contacto" className="py-24 relative">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <Instagram className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            ¿Necesitas algo <span className="gradient-text">diferente</span>?
          </h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Para otras redes sociales (TikTok, YouTube, Twitter/X, Facebook) o servicios personalizados, contáctanos directamente por WhatsApp.
          </p>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-primary-foreground bg-whatsapp transition-transform hover:scale-105 text-lg"
          >
            <MessageCircle className="w-6 h-6" />
            Contactar por WhatsApp
          </a>


        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
