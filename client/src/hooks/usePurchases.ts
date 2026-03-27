/**
 * RevenueCat purchases hook
 * Handles initialization, premium status checks, and purchase flows.
 * Works in web (no-op) and Capacitor native contexts.
 */

import { useState, useEffect, useCallback } from "react";

// Detect if running in a Capacitor native context
const isNative = () =>
  typeof (window as any).Capacitor !== "undefined" &&
  (window as any).Capacitor.isNativePlatform?.();

export interface PurchaseState {
  isPremium: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface UsePurchasesReturn extends PurchaseState {
  purchase: (productId: string) => Promise<boolean>;
  restore: () => Promise<boolean>;
  checkPremium: () => Promise<void>;
}

const REVENUECAT_API_KEY = "test_VzOXyirGzgqMKrsEUZILQBCJLTu";
const PREMIUM_ENTITLEMENT = "premium";

export function usePurchases(): UsePurchasesReturn {
  const [isPremium, setIsPremium] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const checkPremium = useCallback(async () => {
    if (!isNative()) {
      // In web/dev mode, treat as premium so we can develop freely
      // Set to false for proper gate testing
      setIsPremium(false);
      setIsLoading(false);
      return;
    }

    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const info = await Purchases.getCustomerInfo();
      const active = info.customerInfo.entitlements.active;
      setIsPremium(PREMIUM_ENTITLEMENT in active);
    } catch (err: any) {
      console.error("[RevenueCat] checkPremium error:", err);
      setError(err?.message ?? "Failed to check subscription status");
      setIsPremium(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      if (!isNative()) {
        setIsLoading(false);
        return;
      }

      try {
        const { Purchases, LOG_LEVEL } = await import("@revenuecat/purchases-capacitor");
        await Purchases.setLogLevel({ level: LOG_LEVEL.DEBUG });

        const platform = (window as any).Capacitor?.getPlatform?.() ?? "ios";
        await Purchases.configure({ apiKey: REVENUECAT_API_KEY });

        await checkPremium();
      } catch (err: any) {
        console.error("[RevenueCat] init error:", err);
        setError(err?.message ?? "Failed to initialize purchases");
        setIsLoading(false);
      }
    };

    init();
  }, [checkPremium]);

  const purchase = useCallback(async (productId: string): Promise<boolean> => {
    if (!isNative()) {
      console.log("[RevenueCat] Web: skipping purchase for", productId);
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");

      // Get offerings and find the package
      const offerings = await Purchases.getOfferings();
      const current = offerings.offerings.current;
      if (!current) throw new Error("No offerings available");

      const pkg = current.availablePackages.find(
        p => p.product.identifier === productId
      ) ?? current.availablePackages[0];

      if (!pkg) throw new Error("Product not found");

      const result = await Purchases.purchasePackage({ aPackage: pkg });
      const active = result.customerInfo.entitlements.active;
      const nowPremium = PREMIUM_ENTITLEMENT in active;
      setIsPremium(nowPremium);
      return nowPremium;
    } catch (err: any) {
      if (err?.userCancelled) {
        // User cancelled — not an error
        return false;
      }
      console.error("[RevenueCat] purchase error:", err);
      setError(err?.message ?? "Purchase failed");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const restore = useCallback(async (): Promise<boolean> => {
    if (!isNative()) return false;

    setIsLoading(true);
    setError(null);

    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const result = await Purchases.restorePurchases();
      const active = result.customerInfo.entitlements.active;
      const nowPremium = PREMIUM_ENTITLEMENT in active;
      setIsPremium(nowPremium);
      return nowPremium;
    } catch (err: any) {
      console.error("[RevenueCat] restore error:", err);
      setError(err?.message ?? "Restore failed");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isPremium, isLoading, error, purchase, restore, checkPremium };
}
