import { Instagram } from "lucide-react";

const Footer = () => (
  <footer className="py-10 border-t border-border">
    <div className="container text-center">
      <a href="#" className="inline-flex items-center gap-2 font-display text-lg font-bold mb-4">
        <Instagram className="w-5 h-5 text-primary" />
        <span className="gradient-text">InstaBoostPro</span>
      </a>


      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} InstaBoostPro. Todos los derechos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
