import type { Lesson } from "@/lib/lessons/types";
import demandSupply from "./demand-supply";
import economicGrowth from "./economic-growth";
import economicsDefinition from "./economics-definition";
import engineeringEconomics from "./engineering-economics";
import gdpGnp from "./gdp-gnp";
import inflation from "./inflation";
import inflationControl from "./inflation-control";
import interestRates from "./interest-rates";
import monetaryPolicy from "./monetary-policy";
import moneyBanks from "./money-banks";
import nationalIncome from "./national-income";
import priceElasticity from "./price-elasticity";
import savingInvestment from "./saving-investment";

/** The lessons of Hum 2127, in the order of its syllabus. */
export const lessons: Lesson[] = [
  economicsDefinition,
  demandSupply,
  priceElasticity,
  engineeringEconomics,
  nationalIncome,
  inflation,
  inflationControl,
  interestRates,
  moneyBanks,
  savingInvestment,
  gdpGnp,
  economicGrowth,
  monetaryPolicy,
];
