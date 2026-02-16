import { Check, Star, Zap, Crown } from "lucide-react";
import { useState } from "react";
import OrderModal from "./OrderModal";

const plans = [
    {
        name: "Básico",
        price: 69,
        features: [
            "Seguidores reales garantizados",
            "Método de crecimiento orgánico",
            "Segmentación de nichos",
            "Soporte de chat en vivo 24/7",
            "Cancelar en cualquier momento",
        ],
        icon: Star,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
        border: "border-blue-500/20",
        popular: false,
    },
    {
        name: "Premium",
        price: 99,
        features: [
            "Todo lo del Básico",
            "Mayor velocidad de crecimiento",
            "Likes y visualizaciones automáticas",
            "Prioridad en soporte",
            "Segmentación avanzada",
        ],
        icon: Zap,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
        border: "border-purple-500/50",
        popular: true,
    },
    {
        name: "Elite",
        price: 249,
        features: [
            "Todo lo del Premium",
            "Asesoramiento personalizado",
            "Maximización de alcance (Historias, Reels)",
            "Gestor de cuenta dedicado",
            "Garantía de satisfacción total",
        ],
        icon: Crown,
        color: "text-amber-400",
        bg: "bg-amber-500/10",
        border: "border-amber-500/20",
        popular: false,
    },
];

const SubscriptionSection = () => {
    const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: number } | null>(null);

    return (
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl -z-10" />

            <div className="container px-4 mx-auto">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-5xl font-display font-bold gradient-text">
                        Planes Mensuales
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Suscripciones diseñadas para un crecimiento constante y profesional.
                        Elige el nivel que mejor se adapte a tus objetivos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`relative p-8 rounded-2xl border ${plan.border} ${plan.bg} backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-opacity-20 flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-purple-600 rounded-full text-sm font-bold text-white shadow-lg shadow-purple-500/20">
                                    Más Popular
                                </div>
                            )}

                            <div className="mb-6 text-center">
                                <div className={`w-12 h-12 mx-auto rounded-full ${plan.bg} flex items-center justify-center mb-4`}>
                                    <plan.icon className={`w-6 h-6 ${plan.color}`} />
                                </div>
                                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                                <div className="flex items-baseline justify-center gap-1">
                                    <span className="text-4xl font-bold gradient-text">{plan.price}€</span>
                                    <span className="text-muted-foreground">/mes</span>
                                </div>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                                        <Check className={`w-5 h-5 ${plan.color} shrink-0`} />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => setSelectedPlan({ name: plan.name, price: plan.price })}
                                className={`w-full py-3 rounded-lg font-bold transition-all ${plan.popular
                                    ? "bg-gradient-to-r from-primary to-purple-600 text-white shadow-lg shadow-primary/25 hover:shadow-primary/40"
                                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                    }`}
                            >
                                Empezar
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <OrderModal
                open={!!selectedPlan}
                onClose={() => setSelectedPlan(null)}
                service={`Suscripción ${selectedPlan?.name}`}
                amount={1} // Representing 1 month
                price={selectedPlan?.price || 0}
                platform="instagram" // Default to Instagram for subscriptions, user can change if needed or we hardcode it
                isSubscription={true}
            />
        </section>
    );
};

export default SubscriptionSection;
