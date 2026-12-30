import type { Lesson } from "@/lib/lessons/types";
import accountingEquation from "./accounting-equation";
import accountingPrinciples from "./accounting-principles";
import benefitCost from "./benefit-cost";
import costClasses from "./cost-classes";
import costSheet from "./cost-sheet";
import costVolumeProfit from "./cost-volume-profit";
import demandSupply from "./demand-supply";
import depreciationTax from "./depreciation-tax";
import economicGrowth from "./economic-growth";
import economicsDefinition from "./economics-definition";
import engineeringEconomics from "./engineering-economics";
import financialStatements from "./financial-statements";
import gdpGnp from "./gdp-gnp";
import inflation from "./inflation";
import inflationControl from "./inflation-control";
import interestRates from "./interest-rates";
import journalLedger from "./journal-ledger";
import monetaryPolicy from "./monetary-policy";
import moneyBanks from "./money-banks";
import moneyOverTime from "./money-over-time";
import nationalIncome from "./national-income";
import presentValue from "./present-value";
import priceElasticity from "./price-elasticity";
import projectCashFlow from "./project-cash-flow";
import rateOfReturn from "./rate-of-return";
import relevantCost from "./relevant-cost";
import savingInvestment from "./saving-investment";
import standardCosting from "./standard-costing";
import trialBalance from "./trial-balance";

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
  moneyOverTime,
  presentValue,
  rateOfReturn,
  benefitCost,
  depreciationTax,
  projectCashFlow,
  accountingPrinciples,
  accountingEquation,
  journalLedger,
  trialBalance,
  financialStatements,
  costClasses,
  costSheet,
  costVolumeProfit,
  standardCosting,
  relevantCost,
];
