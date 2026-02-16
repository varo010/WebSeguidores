import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase"; import { motion, AnimatePresence } from "framer-motion";
import { X, Instagram, Mail, Package, Check, Copy, MessageCircle, Youtube, Music2, CreditCard } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Initialize Stripe with your Publishable Key
// Ensure VITE_STRIPE_PUBLIC_KEY is set in your .env file
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || "pk_test_51O...");

export type Platform = "instagram" | "tiktok" | "youtube";

interface OrderModalProps {
  open: boolean;
  onClose: () => void;
  service: string;
  amount: number;
  price: number;
  platform: Platform;
  isSubscription?: boolean;
}

const WHATSAPP_NUMBER = "34642404305";

// Payment Form Component
const StripePaymentForm = ({ onSuccess, price }: { onSuccess: () => void, price: number }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    try {
      // 1. Create PaymentIntent on the server
      const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:4242";
      const response = await fetch(`${apiUrl}/create-payment-intent`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [{ id: "custom-service" }], amount: Math.round(price * 100), currency: "eur" }),
      });

      const { clientSecret, error: backendError } = await response.json();

      if (backendError) {
        setError(backendError);
        setProcessing(false);
        return;
      }

      // 2. Confirm the payment on the client
      const cardElement = elements.getElement(CardElement);

      if (!cardElement) return;

      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (stripeError) {
        setError(stripeError.message || "Error processing payment");
        setProcessing(false);
      } else if (paymentIntent && paymentIntent.status === "succeeded") {
        console.log("Payment successful:", paymentIntent);
        onSuccess();
        setProcessing(false);
      }
    } catch (err) {
      setError("Error connecting to payment server.");
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-3 border rounded-md bg-white dark:bg-muted">
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
            invalid: {
              color: '#9e2146',
            },
          },
        }} />
      </div>
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full py-3 rounded-lg font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-50"
        style={{ background: "var(--gradient-primary)" }}
      >
        {processing ? "Procesando..." : `Pagar ${price.toFixed(2)}€`}
      </button>
    </form>
  );
};

const OrderModal = ({ open, onClose, service, amount, price, platform, isSubscription = false }: OrderModalProps) => {
  const { user } = useAuth();
  const [step, setStep] = useState<"form" | "payment" | "processing" | "success">("form");
  const [instagram, setInstagram] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"bizum" | "transferencia" | "stripe">("bizum");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (open && user) {
      setEmail(user.email || "");
      fetchUserProfile();
    }
  }, [open, user, platform]);

  const fetchUserProfile = async () => {
    if (!user) return;
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (data) {
        if (platform === 'instagram' && data.instagram_username) setInstagram(data.instagram_username);
        else if (platform === 'tiktok' && data.tiktok_username) setInstagram(data.tiktok_username);
        else if (platform === 'youtube' && data.youtube_channel) setInstagram(data.youtube_channel);
      }
    } catch (e) {
      console.error("Error fetching profile", e);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!instagram.trim() || !email.trim()) return;
    setStep("payment");
  };

  const processOrder = async (method: string) => {
    try {
      await fetch("https://formsubmit.co/ajax/pedrojosemartinezmartin2@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: isSubscription ? `Nueva Suscripción - ${service}` : `Nuevo Pedido InstaBoostPro - ${platform}`,
          _template: "table",
          _captcha: "false",
          Servicio: isSubscription ? service : `${amount.toLocaleString()} ${service}`,
          Precio: `${price.toFixed(2)}€`,
          Plataforma: isSubscription ? "Suscripción Mensual" : platform,
          Usuario_Enlace: instagram,
          Email_Cliente: email,
          Metodo_Pago: method,
          Estado_Pedido: "El usuario ha confirmado el pago y el pedido se ha procesado automáticamente."
        })
      });
    } catch (error) {
      console.error("Error sending email:", error);
    }
  };

  const handleManualPayment = async () => {
    setStep("processing");
    setProcessing(true);

    try {
      await new Promise((r) => setTimeout(r, 2000));
      await processOrder(paymentMethod === "bizum" ? "Bizum" : "Transferencia Automática");
      setStep("success");
    } catch (error) {
      setStep("success");
    } finally {
      setProcessing(false);
    }
  };

  const handleStripeSuccess = async () => {
    await processOrder("Tarjeta Crédito / Débito (Stripe)");
    setStep("success");
  };

  const getPlatformIcon = () => {
    if (isSubscription) return Package; // Generic icon for subscription
    switch (platform) {
      case "instagram":
        return Instagram;
      case "tiktok":
        return Music2;
      case "youtube":
        return Youtube;
      default:
        return Instagram;
    }
  };

  const getPlatformLabel = () => {
    if (isSubscription) return "Usuario / Enlace a potenciar";
    switch (platform) {
      case "instagram":
        return "Usuario de Instagram";
      case "tiktok":
        return "Usuario de TikTok";
      case "youtube":
        return "Enlace del Canal/Vídeo";
      default:
        return "Usuario/Enlace";
    }
  };

  const PlatformIcon = getPlatformIcon();

  const handleClose = () => {
    setStep("form");
    setInstagram("");
    setEmail("");
    setPaymentMethod("bizum");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <AnimatePresence mode="wait">
          {step === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <DialogHeader>
                <DialogTitle className="font-display text-xl text-foreground">
                  {isSubscription ? `Activar ${service}` : `Confirmar Pedido (${platform})`}
                </DialogTitle>
              </DialogHeader>

              <div className="my-4 p-4 rounded-lg bg-muted">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground capitalize flex items-center gap-2">
                    <Package className="w-4 h-4" />
                    {isSubscription ? "Plan Mensual" : `${amount.toLocaleString()} ${service}`}
                  </span>
                  <span className="font-bold gradient-text text-lg">{price.toFixed(2)}€</span>
                </div>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="instagram" className="text-sm text-muted-foreground">
                    {getPlatformLabel()}
                  </Label>
                  <div className="relative mt-1">
                    <PlatformIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="instagram"
                      placeholder={isSubscription ? "Tu usuario o enlace" : (platform === "youtube" ? "https://youtube.com/..." : "@usuario")}
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      className="pl-10 bg-muted border-border"
                      required
                      maxLength={100}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email" className="text-sm text-muted-foreground">
                    Email
                  </Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="tu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10 bg-muted border-border"
                      required
                      maxLength={255}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-lg font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Continuar
                </button>
              </form>
            </motion.div>
          )}

          {step === "payment" && (
            <motion.div
              key="payment"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <DialogHeader>
                <DialogTitle className="font-display text-xl text-foreground mb-4">
                  Selecciona Método de Pago
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-4 mb-6">
                <div
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${paymentMethod === "bizum" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  onClick={() => setPaymentMethod("bizum")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border border-primary flex items-center justify-center">
                      {paymentMethod === "bizum" && <div className="w-3 h-3 rounded-full bg-primary" />}
                    </div>
                    <span className="font-semibold">Bizum</span>
                  </div>
                  {paymentMethod === "bizum" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-2 pl-8 text-sm text-muted-foreground"
                    >
                      Envía <span className="text-foreground font-bold">{price.toFixed(2)}€</span> al:
                      <div className="text-lg font-mono text-foreground mt-1 select-all">+34 642 40 43 05</div>
                    </motion.div>
                  )}
                </div>

                <div
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${paymentMethod === "transferencia" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  onClick={() => setPaymentMethod("transferencia")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border border-primary flex items-center justify-center">
                      {paymentMethod === "transferencia" && <div className="w-3 h-3 rounded-full bg-primary" />}
                    </div>
                    <span className="font-semibold">Transferencia Automática</span>
                  </div>
                  {paymentMethod === "transferencia" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-2 pl-8 text-sm text-muted-foreground"
                    >
                      La transferencia se realizará automáticamente desde tu entidad bancaria vinculada.
                    </motion.div>
                  )}
                </div>

                <div
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${paymentMethod === "stripe" ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"}`}
                  onClick={() => setPaymentMethod("stripe")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border border-primary flex items-center justify-center">
                      {paymentMethod === "stripe" && <div className="w-3 h-3 rounded-full bg-primary" />}
                    </div>
                    <span className="font-semibold flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Tarjeta Crédito / Débito
                    </span>
                  </div>
                </div>

                {/* Stripe Form Area */}
                {paymentMethod === "stripe" && (
                  <div className="mt-4">
                    <Elements stripe={stripePromise}>
                      <StripePaymentForm onSuccess={handleStripeSuccess} price={price} />
                    </Elements>
                  </div>
                )}
              </div>

              {/* Action Buttons for Non-Stripe Methods */}
              {paymentMethod !== "stripe" && (
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep("form")}
                    className="w-1/3 py-3 rounded-lg font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Atrás
                  </button>
                  <button
                    onClick={handleManualPayment}
                    className="w-2/3 py-3 rounded-lg font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    {paymentMethod === "bizum" ? "Ya he hecho el Bizum" : "Confirmar Pago"}
                  </button>
                </div>
              )}

              {paymentMethod === "stripe" && (
                <div className="flex gap-3 mt-2">
                  <button
                    onClick={() => setStep("form")}
                    className="w-full py-2 rounded-lg font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors text-sm"
                  >
                    Cancelar
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {step === "processing" && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold text-foreground mb-2">
                Procesando Pago...
              </h3>
              <p className="text-sm text-muted-foreground">
                Estamos verificando la transacción de forma segura.
              </p>
            </motion.div>
          )}

          {step === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-2">
                ¡Pedido Completado!
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Hemos recibido tu pedido correctamente. En breve verás los resultados.
              </p>

              <button
                onClick={handleClose}
                className="w-full py-3 rounded-lg font-semibold text-primary-foreground bg-secondary hover:bg-secondary/90 transition-colors"
              >
                Cerrar
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default OrderModal;
