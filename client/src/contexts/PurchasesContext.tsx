/**
 * PurchasesContext
 * Global RevenueCat state — initialized once at app root, available everywhere.
 * Handles SDK init, customer info, entitlement checks, purchases, and restores.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { getRevenueCatApiKey, ENTITLEMENT_ID, isNative } from "@/lib/purchases";
import type { CustomerInfo as RevenueCatCustomerInfo, PurchasesPackage } from "@revenuecat/purchases-capacitor";

interface CustomerInfo {
  activeSubscriptions: string[];
  entitlements: Record<string, { isActive: boolean; expirationDate: string | null }>;
  originalAppUserId: string;
}

interface PurchasesContextValue {
  isPremium: boolean;
  isLoading: boolean;
  isInitialized: boolean;
  customerInfo: CustomerInfo | null;
  error: string | null;
  purchase: (packageIdentifier?: string) => Promise<boolean>;
  restore: () => Promise<boolean>;
  showPaywall: () => Promise<void>;
  showCustomerCenter: () => Promise<void>;
  refreshCustomerInfo: () => Promise<void>;
}

const PurchasesContext = createContext<PurchasesContextValue | null>(null);

export function usePurchases(): PurchasesContextValue {
  const ctx = useContext(PurchasesContext);
  if (!ctx) throw new Error("usePurchases must be used within PurchasesProvider");
  return ctx;
}

function parseCustomerInfo(raw: RevenueCatCustomerInfo): CustomerInfo {
  return {
    originalAppUserId: raw.originalAppUserId ?? "",
    activeSubscriptions: raw.activeSubscriptions ?? [],
    entitlements: Object.fromEntries(
      Object.entries(raw.entitlements?.active ?? {}).map(([k, v]) => [
        k,
        { isActive: true, expirationDate: v.expirationDate ?? null },
      ])
    ),
  };
}

export function PurchasesProvider({ children }: { children: ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isPremium, setIsPremium] = useState(false);
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo | null>(null);
  const [error, setError] = useState<string | null>(null);

  const applyCustomerInfo = useCallback((raw: RevenueCatCustomerInfo) => {
    const info = parseCustomerInfo(raw);
    setCustomerInfo(info);
    setIsPremium(ENTITLEMENT_ID in (raw.entitlements?.active ?? {}));
  }, []);

  // Initialize RevenueCat
  useEffect(() => {
    if (!isNative()) {
      // Web / dev mode — skip native init, mark as done
      setIsLoading(false);
      setIsInitialized(true);
      return;
    }

    const init = async () => {
      try {
        const { Purchases, LOG_LEVEL } = await import("@revenuecat/purchases-capacitor");

        if (!import.meta.env.PROD) {
          await Purchases.setLogLevel({ level: LOG_LEVEL.DEBUG });
        }

        const apiKey = getRevenueCatApiKey();
        if (!apiKey) {
          throw new Error("RevenueCat API key is not configured for this platform");
        }

        await Purchases.configure({ apiKey });

        // Fetch initial customer info
        const { customerInfo: raw } = await Purchases.getCustomerInfo();
        applyCustomerInfo(raw);

        // Listen for updates (e.g. billing retry, subscription renewal)
        Purchases.addCustomerInfoUpdateListener((updated) => {
          applyCustomerInfo(updated);
        });

        setIsInitialized(true);
      } catch (err: any) {
        console.error("[RevenueCat] init failed:", err);
        setError(err?.message ?? "Failed to initialize purchases");
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, [applyCustomerInfo]);

  const refreshCustomerInfo = useCallback(async () => {
    if (!isNative()) return;
    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const { customerInfo: raw } = await Purchases.getCustomerInfo();
      applyCustomerInfo(raw);
    } catch (err: any) {
      console.error("[RevenueCat] refresh failed:", err);
    }
  }, [applyCustomerInfo]);

  const purchase = useCallback(async (packageIdentifier?: string): Promise<boolean> => {
    if (!isNative()) {
      console.log("[RevenueCat] Web: purchase skipped");
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const offerings = await Purchases.getOfferings();
      const current = offerings.current;
      if (!current) throw new Error("No offerings available. Check RevenueCat dashboard.");

      const pkg = packageIdentifier
        ? current.availablePackages.find((p: PurchasesPackage) => p.identifier === packageIdentifier)
        : current.availablePackages[0];

      if (!pkg) throw new Error(`Package "${packageIdentifier}" not found`);

      const { customerInfo: raw } = await Purchases.purchasePackage({ aPackage: pkg });
      applyCustomerInfo(raw);
      return ENTITLEMENT_ID in (raw.entitlements?.active ?? {});
    } catch (err: any) {
      if (err?.userCancelled) return false;
      console.error("[RevenueCat] purchase failed:", err);
      setError(err?.message ?? "Purchase failed. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [applyCustomerInfo]);

  const restore = useCallback(async (): Promise<boolean> => {
    if (!isNative()) return false;

    setIsLoading(true);
    setError(null);

    try {
      const { Purchases } = await import("@revenuecat/purchases-capacitor");
      const { customerInfo: raw } = await Purchases.restorePurchases();
      applyCustomerInfo(raw);
      return ENTITLEMENT_ID in (raw.entitlements?.active ?? {});
    } catch (err: any) {
      console.error("[RevenueCat] restore failed:", err);
      setError(err?.message ?? "Restore failed. Please try again.");
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [applyCustomerInfo]);

  /**
   * Show the RevenueCat native paywall UI (dashboard-configured).
   * Falls back to our custom PaywallModal on web.
   */
  const showPaywall = useCallback(async () => {
    if (!isNative()) return;

    try {
      const { RevenueCatUI } = await import("@revenuecat/purchases-capacitor-ui");
      const result = await RevenueCatUI.presentPaywallIfNeeded({
        requiredEntitlementIdentifier: ENTITLEMENT_ID,
      });
      if (result.result === "PURCHASED" || result.result === "RESTORED") {
        await refreshCustomerInfo();
      }
    } catch (err: any) {
      console.error("[RevenueCatUI] showPaywall failed:", err);
    }
  }, [refreshCustomerInfo]);

  /**
   * Show RevenueCat Customer Center — lets users manage/cancel subscriptions.
   * Reduces support tickets and satisfies Apple requirement for subscription management.
   */
  const showCustomerCenter = useCallback(async () => {
    if (!isNative()) return;

    try {
      const { RevenueCatUI } = await import("@revenuecat/purchases-capacitor-ui");
      await RevenueCatUI.presentCustomerCenter();
    } catch (err: any) {
      console.error("[RevenueCatUI] showCustomerCenter failed:", err);
    }
  }, []);

  return (
    <PurchasesContext.Provider
      value={{
        isPremium,
        isLoading,
        isInitialized,
        customerInfo,
        error,
        purchase,
        restore,
        showPaywall,
        showCustomerCenter,
        refreshCustomerInfo,
      }}
    >
      {children}
    </PurchasesContext.Provider>
  );
}
