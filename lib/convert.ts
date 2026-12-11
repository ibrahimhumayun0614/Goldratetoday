import {
  DEFAULT_USD_AED,
  DEFAULT_USD_INR,
  PURITIES,
  TOLA_GRAMS,
  TROY_OUNCE_GRAMS,
  type Purity,
} from "./constants";
import type { PurityPrice } from "./types";

export function getUsdAedRate(): number {
  const raw = Number(process.env.USD_AED_REFERENCE_RATE);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_USD_AED;
}

export function getUsdInrRate(): number {
  const raw = Number(process.env.USD_INR_REFERENCE_RATE);
  return Number.isFinite(raw) && raw > 0 ? raw : DEFAULT_USD_INR;
}

export function usdOunceToAedPerGram24k(
  usdPerOunce: number,
  usdAedRate = getUsdAedRate(),
): number {
  return (usdPerOunce * usdAedRate) / TROY_OUNCE_GRAMS;
}

export function purityFrom24k(price24k: number, purity: Purity): number {
  return (price24k * purity) / 24;
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

export function buildPurityPrices(
  price24k: number,
  previous24k: number | null,
): PurityPrice[] {
  return PURITIES.map((purity) => {
    const perGram = roundMoney(purityFrom24k(price24k, purity));
    if (previous24k == null || previous24k <= 0) {
      return {
        purity,
        perGram,
        changeAed: null,
        changePercent: null,
      };
    }
    const previous = roundMoney(purityFrom24k(previous24k, purity));
    const changeAed = roundMoney(perGram - previous);
    const changePercent = roundMoney((changeAed / previous) * 100);
    return { purity, perGram, changeAed, changePercent };
  });
}

export function gramsPrice(perGram: number, grams: number): number {
  return roundMoney(perGram * grams);
}

export function tolaPrice(perGram: number): number {
  return gramsPrice(perGram, TOLA_GRAMS);
}

export function ouncePrice(perGram: number): number {
  return gramsPrice(perGram, TROY_OUNCE_GRAMS);
}

export function aedToInr(aed: number, usdInr: number, usdAed: number): number {
  const aedInr = usdInr / usdAed;
  return roundMoney(aed * aedInr);
}
