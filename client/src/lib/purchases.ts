/**
 * RevenueCat purchases configuration
 * Central config for all purchase-related constants.
 */

const getPlatform = () => {
  const capacitor = (window as any).Capacitor;
  return typeof capacitor?.getPlatform === "function"
    ? capacitor.getPlatform()
    : "web";
};

export const getRevenueCatApiKey = () => {
  const platform = getPlatform();

  if (platform === "ios") {
    return import.meta.env.VITE_REVENUECAT_IOS_KEY ?? "";
  }

  if (platform === "android") {
    return import.meta.env.VITE_REVENUECAT_ANDROID_KEY ?? "";
  }

  return "";
};

// Entitlement identifier — must match exactly what's in RevenueCat dashboard
export const ENTITLEMENT_ID =
  import.meta.env.VITE_REVENUECAT_ENTITLEMENT_ID || "pro";

// Product identifiers — must match App Store Connect
export const PRODUCTS = {
  monthly: "com.exotiq.gashacks.premium.monthly",
  yearly: "com.exotiq.gashacks.premium.yearly",
  lifetime: "com.exotiq.gashacks.premium.lifetime",
} as const;

// Offering identifier — "default" uses RevenueCat's current offering
export const OFFERING_ID = "default";

// Detect Capacitor native runtime
export const isNative = () =>
  typeof (window as any).Capacitor !== "undefined" &&
  (window as any).Capacitor.isNativePlatform?.() === true;
