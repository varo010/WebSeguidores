import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Heart, Eye, Sparkles, Instagram, Youtube, Music2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import OrderModal, { Platform } from "./OrderModal";

type ServiceType = "seguidores" | "likes" | "visualizaciones";

interface Pack {
  amount: number;
  price: number;
}

const priceMap: Record<Platform, Record<ServiceType, Pack[]>> = {
  instagram: {
    seguidores: [
      { amount: 1000, price: 8 },
      { amount: 5000, price: 30 },
      { amount: 10000, price: 55 },
      { amount: 20000, price: 100 },
      { amount: 50000, price: 210 },
      { amount: 100000, price: 350 },
      { amount: 500000, price: 1100 },
    ],
    likes: [
      { amount: 1000, price: 8 },
      { amount: 5000, price: 35 },
      { amount: 10000, price: 60 },
      { amount: 20000, price: 100 },
      { amount: 50000, price: 160 },
    ],
    visualizaciones: [
      { amount: 1000, price: 2.99 },
      { amount: 2000, price: 4.99 },
      { amount: 5000, price: 10.99 },
      { amount: 10000, price: 19.99 },
      { amount: 25000, price: 44.99 },
      { amount: 50000, price: 79.99 },
    ],
  },
  tiktok: {
    seguidores: [
      { amount: 200, price: 8 },
      { amount: 1000, price: 30 },
      { amount: 5000, price: 120 },
      { amount: 10000, price: 200 },
      { amount: 20000, price: 360 },
      { amount: 50000, price: 700 },
      { amount: 100000, price: 1000 },
      { amount: 500000, price: 2830 },
    ],
    likes: [
      { amount: 200, price: 3 },
      { amount: 1000, price: 8 },
      { amount: 5000, price: 27 },
      { amount: 10000, price: 44 },
      { amount: 20000, price: 71 },
      { amount: 50000, price: 120 },
      { amount: 100000, price: 200 },
      { amount: 500000, price: 623 },
    ],
    visualizaciones: [
      { amount: 1000, price: 1.99 },
      { amount: 5000, price: 6.99 },
      { amount: 10000, price: 12.99 },
      { amount: 50000, price: 49.99 },
    ],
  },
  youtube: {
    seguidores: [
      { amount: 200, price: 8 },
      { amount: 1000, price: 30 },
      { amount: 5000, price: 120 },
      { amount: 10000, price: 200 },
      { amount: 20000, price: 360 },
      { amount: 50000, price: 700 },
      { amount: 100000, price: 1000 },
      { amount: 500000, price: 2815 },
    ],
    likes: [
      { amount: 200, price: 5 },
      { amount: 1000, price: 26 },
      { amount: 5000, price: 110 },
      { amount: 10000, price: 180 },
      { amount: 20000, price: 300 },
      { amount: 50000, price: 500 },
      { amount: 100000, price: 800 },
      { amount: 500000, price: 1857 },
    ],
    visualizaciones: [
      { amount: 1000, price: 3.99 },
      { amount: 5000, price: 14.99 },
      { amount: 10000, price: 24.99 },
      { amount: 50000, price: 99.99 },
    ],
  },
};

const serviceIcons: Record<ServiceType, React.ElementType> = {
  seguidores: Users,
  likes: Heart,
  visualizaciones: Eye,
  // comments: MessageCircle,
};

const tabs: { key: ServiceType; label: string }[] = [
  { key: "seguidores", label: "Seguidores" },
  { key: "likes", label: "Likes" },
  { key: "visualizaciones", label: "Visualizaciones" },
];

const platformTabs: { key: Platform; label: string; icon: React.ElementType }[] = [
  { key: "instagram", label: "Instagram", icon: Instagram },
  { key: "tiktok", label: "TikTok", icon: Music2 },
  { key: "youtube", label: "YouTube", icon: Youtube },
];

const PacksSection = () => {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [activeTab, setActiveTab] = useState<ServiceType>("seguidores");
  const [customAmount, setCustomAmount] = useState(5000);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPack, setSelectedPack] = useState<{
    service: ServiceType;
    amount: number;
    price: number;
  } | null>(null);

  const packs = priceMap[platform][activeTab] || [];
  const Icon = serviceIcons[activeTab];

  const getCustomPrice = (amount: number): number => {
    if (activeTab === "visualizaciones") {
      return platform === "youtube"
        ? (amount / 1000) * 5
        : (amount / 1000) * 0.5;
    }

    const packs = priceMap[platform][activeTab];
    if (!packs || packs.length === 0) return 0;

    // Interpolate price
    if (amount <= packs[0].amount) return packs[0].price;
    if (amount >= packs[packs.length - 1].amount) return packs[packs.length - 1].price;
    for (let i = 0; i < packs.length - 1; i++) {
      if (amount >= packs[i].amount && amount <= packs[i + 1].amount) {
        const ratio = (amount - packs[i].amount) / (packs[i + 1].amount - packs[i].amount);
        return Math.round((packs[i].price + ratio * (packs[i + 1].price - packs[i].price)) * 100) / 100;
      }
    }
    return 0;
  };

  const handleSelect = (amount: number, price: number) => {
    setSelectedPack({ service: activeTab, amount, price });
    setModalOpen(true);
  };

  // Reset and clamp custom amount when tab/platform changes
  const sliderConfig = activeTab === "visualizaciones"
    ? { min: 1000, max: 100000, step: 1000 }
    : { min: platform === "instagram" ? 500 : 200, max: 100000, step: 100 };

  if (customAmount < sliderConfig.min) setCustomAmount(sliderConfig.min);

  return (
    <section id="packs" className="py-24 relative">
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Elige tu <span className="gradient-text">Pack</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Selecciona el servicio y la cantidad que mejor se adapte a tus necesidades.
          </p>
        </motion.div>

        {/* Platform Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-xl bg-muted/50 p-1.5 gap-2 border border-border">
            {platformTabs.map((p) => {
              const Icon = p.icon;
              const isActive = platform === p.key;
              return (
                <button
                  key={p.key}
                  onClick={() => setPlatform(p.key)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-300 ${isActive
                    ? "bg-background text-foreground shadow-sm scale-105"
                    : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-primary" : ""}`} />
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-lg bg-muted p-1 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-2.5 rounded-md text-sm font-medium transition-all ${activeTab === tab.key
                  ? "text-primary-foreground shadow-md"
                  : "text-muted-foreground hover:text-foreground"
                  }`}
                style={activeTab === tab.key ? { background: "var(--gradient-primary)" } : {}}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Packs grid - Hidden for Visualizaciones */}
        {activeTab !== "visualizaciones" && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
            {packs.map((pack, i) => (
              <div
                key={i}
                onClick={() => handleSelect(pack.amount, pack.price)}
                className="group gradient-border rounded-xl p-6 card-hover cursor-pointer text-center"
                style={{ background: "var(--gradient-card)" }}
              >
                <Icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-2xl md:text-3xl font-display font-bold text-foreground mb-1">
                  {pack.amount.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mb-4 capitalize">{activeTab}</p>
                <p className="text-xl font-display font-bold gradient-text mb-4">
                  {pack.price.toFixed(2)}€
                </p>
                <button
                  className="w-full py-2.5 rounded-lg text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Seleccionar
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Custom pack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-border rounded-xl p-8 max-w-2xl mx-auto text-center"
          style={{ background: "var(--gradient-card)" }}
        >
          <Sparkles className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-xl font-display font-semibold mb-2 text-foreground">
            Pack Personalizado
          </h3>
          <p className="text-sm text-muted-foreground mb-6">
            Elige la cantidad exacta que necesitas
          </p>

          <div className="mb-6 px-4">
            <Slider
              value={[customAmount]}
              onValueChange={([v]) => setCustomAmount(v)}
              min={sliderConfig.min}
              max={sliderConfig.max}
              step={sliderConfig.step}
              className="mb-4"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{sliderConfig.min.toLocaleString()}</span>
              <span className="text-foreground font-bold text-lg">
                {customAmount.toLocaleString()} {activeTab}
              </span>
              <span>{sliderConfig.max.toLocaleString()}</span>
            </div>
          </div>

          <p className="text-2xl font-display font-bold gradient-text mb-6">
            {getCustomPrice(customAmount).toFixed(2)}€
          </p>

          <button
            onClick={() => handleSelect(customAmount, getCustomPrice(customAmount))}
            className="px-8 py-3 rounded-lg font-semibold text-primary-foreground glow-effect transition-transform hover:scale-105"
            style={{ background: "var(--gradient-primary)" }}
          >
            Pedir Pack Personalizado
          </button>
        </motion.div>
      </div>

      {selectedPack && (
        <OrderModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          service={selectedPack.service}
          amount={selectedPack.amount}
          price={selectedPack.price}
          platform={platform}
        />
      )}
    </section>
  );
};

export default PacksSection;
