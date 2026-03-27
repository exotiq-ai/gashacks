/**
 * PremiumGate — wraps content that requires Gas Hacks Pro.
 * blur=true: shows blurred preview with lock overlay
 * blur=false (default): replaces content with upgrade card
 */

import { useState, ReactNode } from "react";
import { Lock, Zap } from "lucide-react";
import { PaywallModal } from "./PaywallModal";
import { usePurchases } from "@/contexts/PurchasesContext";

interface PremiumGateProps {
  children: ReactNode;
  featureName?: string;
  blur?: boolean;
}

export function PremiumGate({ children, featureName, blur = false }: PremiumGateProps) {
  const { isPremium, isLoading } = usePurchases();
  const [showPaywall, setShowPaywall] = useState(false);

  if (isLoading) return null;
  if (isPremium) return <>{children}</>;

  const trigger = (
    <>
      <button
        className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 text-white text-sm font-semibold shadow-md touch-manipulation active:scale-95 transition-transform"
        onClick={() => setShowPaywall(true)}
      >
        <Zap className="h-4 w-4" />
        Upgrade · $2.99/mo
      </button>
      <PaywallModal
        open={showPaywall}
        onClose={() => setShowPaywall(false)}
        featureName={featureName}
      />
    </>
  );

  if (blur) {
    return (
      <>
        <div className="relative">
          <div className="pointer-events-none select-none" style={{ filter: "blur(4px)", opacity: 0.45 }}>
            {children}
          </div>
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 cursor-pointer rounded-xl"
            onClick={() => setShowPaywall(true)}
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
              <Lock className="h-5 w-5 text-white" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-foreground">Premium Feature</p>
              {featureName && <p className="text-xs text-muted-foreground">{featureName}</p>}
            </div>
            {trigger}
          </div>
        </div>
        <PaywallModal open={showPaywall} onClose={() => setShowPaywall(false)} featureName={featureName} />
      </>
    );
  }

  return (
    <>
      <div
        className="flex flex-col items-center justify-center gap-4 p-8 rounded-xl bg-gradient-to-br from-orange-500/5 to-orange-600/5 border border-orange-500/20 cursor-pointer hover:border-orange-500/40 transition-colors"
        onClick={() => setShowPaywall(true)}
      >
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
          <Lock className="h-6 w-6 text-white" />
        </div>
        <div className="text-center">
          <p className="font-semibold text-foreground">{featureName ?? "Premium Feature"}</p>
          <p className="text-sm text-muted-foreground mt-1">Upgrade to Gas Hacks Pro to unlock this</p>
        </div>
        {trigger}
      </div>
    </>
  );
}
