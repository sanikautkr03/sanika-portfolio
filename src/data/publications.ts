import type { TintKey } from "@/lib/tints";

export type PublicationStatus = "published" | "in-progress";

export type Publication = {
  id: string;
  title: string;
  status: PublicationStatus;
  date: string;
  venue: string;
  doi?: string;
  url?: string;
  github?: string;
  abstract: string;
  highlights: string[];
  tags: string[];
  authors: string[];
  tint: TintKey;
  metrics?: { label: string; value: string }[];
};

export const publications: Publication[] = [
  {
    id: "fingerprint-blood-group",
    title:
      "Fingerprint-Based Blood Group Classification Using Ensemble Stacking and Meta-model",
    status: "published",
    date: "Published · 2 Jan 2026",
    venue: "ITAI 2025 · Springer LNNS (Lecture Notes in Networks and Systems)",
    doi: "10.1007/978-981-96-9682-6_14",
    url: "https://link.springer.com/chapter/10.1007/978-981-96-9682-6_14",
    abstract:
      "Ensemble stacking with ResNet50, VGG16, and EfficientNetB0 base models and logistic regression meta-classifier for fingerprint-based blood group prediction. SMOTE addresses class imbalance; the system achieves 93% accuracy for non-invasive diagnostic support.",
    highlights: [
      "93% classification accuracy on fingerprint imagery",
      "Ensemble stacking: ResNet50 + VGG16 + EfficientNetB0",
      "SMOTE for minority-class performance",
      "Published at KLE Technological University (ITAI 2025)",
    ],
    tags: ["Deep Learning", "Ensemble Learning", "Medical AI", "Computer Vision"],
    authors: [
      "Sandesh A. Chavan",
      "Sanika Uttarkar",
      "Nisarga M. Savadatti",
      "Santosh",
      "Prema T. Akkasaligar",
    ],
    tint: "cream",
    metrics: [
      { label: "Accuracy", value: "93%" },
      { label: "Models", value: "3 + meta" },
      { label: "Venue", value: "Springer" },
    ],
  },
  {
    id: "v2x-proof-of-collaboration",
    title: "Incentive-based Proof of Collaboration for V2X Communication",
    status: "in-progress",
    date: "Research in progress · 2026",
    venue: "Intelligent Transportation · V2X Security",
    github: "https://github.com/sanikautkr03/v2x-communication",
    abstract:
      "Ongoing research on secure vehicle-to-everything communication with incentive mechanisms for collaborative alert broadcasting. Builds on a full V2X simulator with IEEE 1609.2 security, ECDSA signing, and SUMO-based traffic scenarios.",
    highlights: [
      "V2X simulator: V2V, V2P, V2I with security framework",
      "SHA-256, ECDSA (SECP256R1), X.509 certificates",
      "Collision prediction with TTC & distance metrics",
      "Blockchain-inspired proof of collaboration (in progress)",
    ],
    tags: ["V2X", "Blockchain", "Python", "SUMO", "Cybersecurity"],
    authors: ["Sanika Uttarkar"],
    tint: "sky",
    metrics: [
      { label: "Protocol", value: "IEEE 1609.2" },
      { label: "Stack", value: "Python" },
      { label: "Status", value: "Active" },
    ],
  },
];
