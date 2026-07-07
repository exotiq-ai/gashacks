import { describe, expect, it } from "vitest";
import {
  calculateBlend,
  calculateEmptyTankBlend,
  calculateEthanolOnlyBlend,
} from "./calculator";

describe("calculateBlend", () => {
  it("fills an empty 15 gallon tank to E30 using E10 pump gas and E85", () => {
    const result = calculateEmptyTankBlend(15, 30, 10, 85);

    expect(result.canFillToTarget).toBe(true);
    expect(result.ethanolToAdd).toBe(4);
    expect(result.pumpGasToAdd).toBe(11);
    expect(result.resultingMix).toBe(30);
    expect(result.totalFuelAfter).toBe(15);
  });

  it("rejects lowering ethanol percentage without draining existing fuel", () => {
    const result = calculateBlend({
      tankSize: 15,
      currentLevel: 50,
      currentEthanol: 60,
      targetEthanol: 30,
      pumpGasEthanol: 10,
      ethanolFuelPercent: 85,
    });

    expect(result.canFillToTarget).toBe(false);
    expect(result.errorMessage).toMatch(/Cannot reduce ethanol percentage/);
  });

  it("calculates ethanol-only top-off from current tank volume", () => {
    const result = calculateEthanolOnlyBlend({
      tankSize: 16,
      currentLevel: 25,
      currentEthanol: 10,
      targetEthanol: 60,
      pumpGasEthanol: 10,
      ethanolFuelPercent: 85,
    });

    expect(result.ethanolToAdd).toBe(12);
    expect(result.pumpGasToAdd).toBe(0);
    expect(result.totalFuelAfter).toBe(16);
    expect(result.resultingMix).toBe(66.3);
  });
});
