/**
 * RevenueCat purchases configuration
 * Central config for all purchase-related constants.
 */

export const RC_API_KEY = "test_VzOXyirGzgqMKrsEUZILQBCJLTu";

// Entitlement identifier — must match exactly what's in RevenueCat dashboard
export const ENTITLEMENT_ID = "Gas Hacks Pro";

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
