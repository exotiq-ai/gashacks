/**
 * PaywallModal
 * - On native (iOS/Android): triggers the RevenueCat native paywall UI (dashboard-configured)
 * - On web / dev: shows our custom premium modal
 */

import { useState, useEffect } from "react";
import { X, Zap, MapPin, History, Car, DollarSign, Star, RotateCcw, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePurchases } from "@/contexts/PurchasesContext";
import { isNative, PRODUCTS } from "@/lib/purchases";
import { toast } from "sonner";

const FEATURES = [
  { icon: Car,         label: "Full vehicle database",  sub: "Auto-fill tank sizes for 50+ vehicles" },
  { icon: MapPin,      label: "E85 Station Finder",     sub: "Find nearby flex fuel + tap to navigate" },
  { icon: DollarSign,  label: "Cost calculator",        sub: "Compare blend costs in real time" },
  { icon: History,     label: "Unlimited tank history", sub: "Cloud sync across all your devices" },
];

interface PaywallModalProps {
  open: boolean;
  onClose: () => void;
  featureName?: string;
}

export function PaywallModal({ open, onClose, featureName }: PaywallModalProps) {
  const { purchase, restore, showPaywall, isLoading, isPremium } = usePurchases();
  const [selectedProduct, setSelectedProduct] = useState<"monthly" | "yearly">("monthly");
  const [restoring, setRestoring] = useState(false);

  // On native: immediately delegate to RC native paywall
  useEffect(() => {
    if (open && isNative()) {
      showPaywall().then(onClose);
    }
  }, [open, showPaywall, onClose]);

  // Close if user becomes premium (e.g. via restore)
  useEffect(() => {
    if (isPremium && open) onClose();
  }, [isPremium, open, onClose]);

  // Don't render custom UI on native — RC handles it
  if (!open || isNative()) return null;

  const handlePurchase = async () => {
    const productId = selectedProduct === "yearly"
      ? PRODUCTS.yearly
      : PRODUCTS.monthly;

    const success = await purchase(productId);
    if (success) {
      toast.success("Welcome to Gas Hacks Premium! 🔥");
      onClose();
    } else if (!isLoading) {
      toast.error("Purchase could not be completed. Try again.");
    }
  };

  const handleRestore = async () => {
    setRestoring(true);
    const success = await restore();
    setRestoring(false);
    if (success) {
      toast.success("Purchases restored successfully!");
      onClose();
    } else {
      toast.info("No previous purchases found.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-md bg-card border border-border rounded-2xl overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-300">

        {/* Header gradient */}
        <div className="relative bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-6 pb-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center touch-manipulation"
          >
            <X className="h-4 w-4 text-white" />
          </button>

          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-white/80 text-sm font-medium uppercase tracking-wider">Gas Hacks Pro</span>
          </div>

          <h2 className="text-2xl font-bold text-white mb-1">Unlock everything</h2>
          {featureName && (
            <p className="text-white/70 text-sm">
              Unlock <span className="text-white font-medium">{featureName}</span> and more
            </p>
          )}

          {/* Plan toggle */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setSelectedProduct("monthly")}
              className={`flex-1 rounded-xl p-3 text-center transition-all border ${
                selectedProduct === "monthly"
                  ? "bg-white text-orange-600 border-white font-semibold"
                  : "bg-black/20 text-white/80 border-white/20"
              }`}
            >
              <div className="text-lg font-bold">$2.99</div>
              <div className="text-xs">per month</div>
            </button>
            <button
              onClick={() => setSelectedProduct("yearly")}
              className={`flex-1 rounded-xl p-3 text-center transition-all border relative ${
                selectedProduct === "yearly"
                  ? "bg-white text-orange-600 border-white font-semibold"
                  : "bg-black/20 text-white/80 border-white/20"
              }`}
            >
              {/* Best value badge */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                BEST VALUE
              </div>
              <div className="text-lg font-bold">$19.99</div>
              <div className="text-xs">per year · save 44%</div>
            </button>
          </div>
        </div>

        {/* Features */}
        <div className="p-6 space-y-4 bg-card">
          {FEATURES.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon className="h-4 w-4 text-orange-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
              <Star className="h-3.5 w-3.5 text-orange-500 flex-shrink-0 ml-auto mt-1" />
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="px-6 pb-6 space-y-3">
          <Button
            onClick={handlePurchase}
            disabled={isLoading}
            className="w-full min-h-[52px] text-base font-semibold bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 touch-manipulation shadow-lg shadow-orange-500/25"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : selectedProduct === "yearly" ? (
              "Start Premium · $19.99/yr"
            ) : (
              "Start Premium · $2.99/mo"
            )}
          </Button>

          <button
            onClick={handleRestore}
            disabled={restoring}
            className="w-full flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors py-2 touch-manipulation"
          >
            {restoring ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RotateCcw className="h-3.5 w-3.5" />}
            {restoring ? "Restoring..." : "Restore purchases"}
          </button>

          <p className="text-xs text-muted-foreground/60 text-center">
            Cancel anytime. Subscription auto-renews. Charged to your Apple ID.
          </p>
        </div>
      </div>
    </div>
  );
}
