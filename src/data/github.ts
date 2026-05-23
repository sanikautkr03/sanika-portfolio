/** GitHub profile & repository intelligence — sourced from github.com/sanikautkr03 */

export const githubProfile = {
  username: "sanikautkr03",
  url: "https://github.com/sanikautkr03",
  publicRepos: 12,
  memberSince: "2022",
} as const;

export type GitHubRepo = {
  name: string;
  url: string;
  description: string;
  language: string | null;
  topics: string[];
  updated: string;
};

export const githubRepos: GitHubRepo[] = [
  {
    name: "v2x-communication",
    url: "https://github.com/sanikautkr03/v2x-communication",
    description:
      "V2X communication simulator with security framework, collision prediction, and IEEE 1609.2 messaging.",
    language: "Python",
    topics: ["v2x", "security", "simulation"],
    updated: "2026-02",
  },
  {
    name: "FlightNetworks",
    url: "https://github.com/sanikautkr03/FlightNetworks",
    description:
      "C-based flight management with graph structures and Dijkstra routing for bookings and scheduling.",
    language: "C",
    topics: ["dsa", "graphs"],
    updated: "2024-08",
  },
  {
    name: "PCOD-Image-Classifier",
    url: "https://github.com/sanikautkr03/PCOD-Image-Classifier",
    description: "Image classification pipeline for PCOD detection.",
    language: "JavaScript",
    topics: ["ml", "healthcare"],
    updated: "2025-12",
  },
  {
    name: "pcos-api",
    url: "https://github.com/sanikautkr03/pcos-api",
    description: "API for PCOS detection — healthcare ML backend.",
    language: "Python",
    topics: ["api", "healthcare"],
    updated: "2025-11",
  },
  {
    name: "ConverSQL-Text-to-SQL-Converter",
    url: "https://github.com/sanikautkr03/ConverSQL-Text-to-SQL-Converter",
    description:
      "Transformer-based natural language to SQL conversion study.",
    language: "Jupyter Notebook",
    topics: ["nlp", "sql", "transformers"],
    updated: "2025-06",
  },
  {
    name: "mininet-wifi-experiments",
    url: "https://github.com/sanikautkr03/mininet-wifi-experiments",
    description: "Wireless network simulation experiments using Mininet-WiFi.",
    language: "Python",
    topics: ["networking"],
    updated: "2025-06",
  },
];

/** Maps portfolio project slugs to GitHub repos */
export const projectRepoMap: Record<string, { github?: string; repoName?: string }> = {
  "autonomous-car-v2x": {
    github: "https://github.com/sanikautkr03/v2x-communication",
    repoName: "v2x-communication",
  },
  "flight-management": {
    github: "https://github.com/sanikautkr03/FlightNetworks",
    repoName: "FlightNetworks",
  },
  "vital-choice": {
    github: "https://github.com/sanikautkr03/pcos-api",
    repoName: "pcos-api",
  },
};
