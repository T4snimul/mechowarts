import type { Lesson } from "@/lib/lessons/types";
import ageingCivilization from "./ageing-civilization";
import biomedicalTechnology from "./biomedical-technology";
import bureaucracy from "./bureaucracy";
import culturalSystems from "./cultural-systems";
import cultureElements from "./culture-elements";
import economicsEthics from "./economics-ethics";
import globalizationRights from "./globalization-rights";
import informationSystems from "./information-systems";
import populationEnvironment from "./population-environment";
import ruralSociology from "./rural-sociology";
import socialInstitutions from "./social-institutions";
import socialPolicy from "./social-policy";
import socialization from "./socialization";
import societyGroups from "./society-groups";
import sociologyArchitecture from "./sociology-architecture";
import stratificationStatus from "./stratification-status";
import techEthics from "./tech-ethics";
import techHistory from "./tech-history";
import techSocial from "./tech-social";
import urbanEcology from "./urban-ecology";

export const lessons: Lesson[] = [
  sociologyArchitecture,
  societyGroups,
  cultureElements,
  culturalSystems,
  ageingCivilization,
  urbanEcology,
  socialization,
  ruralSociology,
  socialInstitutions,
  bureaucracy,
  stratificationStatus,
  socialPolicy,
  techHistory,
  techSocial,
  techEthics,
  economicsEthics,
  globalizationRights,
  informationSystems,
  biomedicalTechnology,
  populationEnvironment,
];
