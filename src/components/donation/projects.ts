// Shared list of projects donors can designate in the on-site donation
// form. Keep this as the single source of truth — the donation modal
// and the project select components all read from here.

export interface DonationProject {
  id: string;
  name: string;
  description: string;
}

export const DONATION_PROJECTS: DonationProject[] = [
  {
    id: "meknes-neonatal",
    name: "Meknes Neonatal Training Mission",
    description:
      "Train NICU nurses and midwives in Meknes, Morocco — December 2026",
  },
  {
    id: "education",
    name: "Education Access",
    description: "Support educational resources for underprivileged children",
  },
  {
    id: "healthcare",
    name: "Healthcare Initiative",
    description: "Provide medical care in remote areas",
  },
  {
    id: "clean-water",
    name: "Clean Water Project",
    description: "Build wells and water purification systems",
  },
  {
    id: "nutrition",
    name: "Child Nutrition",
    description: "Support healthy meal programs for school children",
  },
  {
    id: "infrastructure",
    name: "School Infrastructure",
    description: "Build and renovate educational facilities",
  },
  {
    id: "general",
    name: "General Fund",
    description: "Support all our programs, allocated where needed most",
  },
];

/** LaunchGood campaign for the Meknes mission (note: "mecnes" spelling). */
export const MEKNES_LAUNCHGOOD_URL =
  "https://www.launchgood.com/v4/campaign/decreasing_infant_mortality_in_mecnes_morroco";
