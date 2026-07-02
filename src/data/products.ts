export type ProductVisualKind = "workflow" | "analytics" | "iot";

export interface ProductMeta {
  industry: string;
  platform: string;
  deployment: string;
  category: string;
}

export interface PSIItem {
  label: string;
  body: string;
}

export interface Product {
  slug: string;
  index: string;
  category: string;
  name: string;
  positioning: string;
  capabilities: string[];
  trust?: string[];
  tech: string[];
  visual: ProductVisualKind;
  video: string;
  meta?: ProductMeta;
  psi?: PSIItem[];
}

export const PRODUCTS: Product[] = [
  {
    slug: "conference-toolkit",
    index: "01",
    category: "Workflow Intelligence",
    name: "Conference Management Toolkit",
    visual: "workflow",
    video: "/products/CMT.gif",
    positioning:
      "An intelligent end-to-end platform designed to streamline the complete conference lifecycle, from paper submissions and reviewer coordination to scheduling, communication and post-event analytics. Built for academic and professional institutions, it reduces administrative overhead while improving transparency, efficiency and decision-making across every stage of the event.",
    capabilities: [
      "Paper submission & review automation",
      "AI-assisted reviewer assignment",
      "Schedule optimization",
      "Analytics & reporting",
      "Paperless workflows",
      "Resource optimization",
    ],
    trust: ["Built for academic & professional institutions", "Paperless, sustainable workflows", "Real-time analytics & reporting"],
    tech: ["AI-assisted matching", "Workflow automation", "Analytics dashboards", "Cloud architecture"],
    meta: {
      industry: "Academic & Professional Events",
      platform: "Web Application",
      deployment: "Cloud Based",
      category: "Workflow Intelligence",
    },
    psi: [
      {
        label: "The Challenge",
        body: "Managing conferences involves fragmented processes across submissions, peer review, scheduling, registrations and communication — consuming significant organizer and reviewer time.",
      },
      {
        label: "The Solution",
        body: "An integrated digital platform that automates the entire conference lifecycle, from paper submission and reviewer assignment to registration, payments and program scheduling.",
      },
      {
        label: "The Outcome",
        body: "Reduced administrative workload, faster review cycles, real-time analytics and a paperless, sustainable workflow for organizers, reviewers, authors and participants alike.",
      },
    ],
  },
  {
    slug: "nba-naac-framework",
    index: "02",
    category: "Evaluation Analytics",
    name: "Accreditation Intelligence Platform",
    visual: "analytics",
    video: "/products/AIP.gif",
    positioning:
      "A comprehensive accreditation intelligence platform that transforms fragmented institutional data into structured, actionable insights. By automating evidence mapping, evaluation workflows and performance visualization, it enables institutions to monitor progress, simplify compliance processes and make more informed strategic decisions.",
    capabilities: [
      "Automated CO–PO–PSO attainment calculations",
      "Real-time analytics and interactive dashboards",
      "NBA and NAAC compliant reporting",
      "Historical trend analysis and benchmarking",
      "Data-driven accreditation readiness indicators",
      "Secure, centralized academic data management",
    ],
    trust: ["Aligned with NBA / NAAC frameworks", "Research-backed methodology", "Pilot deployment ready"],
    tech: ["Data analytics", "Visualization systems", "Predictive models", "Outcome assessment frameworks"],
    meta: {
      industry: "Higher Education & Accreditation",
      platform: "Web Application",
      deployment: "Cloud Based",
      category: "Evaluation Analytics",
    },
    psi: [
      {
        label: "The Challenge",
        body: "Accreditation processes involve extensive documentation, repetitive calculations and manual analysis that consume significant faculty and administrative time.",
      },
      {
        label: "The Solution",
        body: "Automates outcome-based education workflows — including CO-PO-PSO mapping, attainment calculations and accreditation reporting — with dashboards for real-time visibility into program performance.",
      },
      {
        label: "The Outcome",
        body: "Reduced manual effort and errors, improved transparency, and stronger institutional preparedness for accreditation cycles through continuous, data-driven quality improvement.",
      },
    ],
  },
  {
    slug: "home-garden-robot",
    index: "03",
    category: "Environmental IoT",
    name: "Smart IoT Home Garden Robot",
    visual: "iot",
    video: "/products/AHGS.gif",
    positioning:
      "A smart automation system that combines IoT sensing, environmental monitoring and intelligent control to simplify everyday plant care. Designed to support sustainable living, it continuously tracks growing conditions and optimizes resource usage while reducing manual intervention.",
    capabilities: [
      "Soil moisture and temperature sensing",
      "Automated irrigation management",
      "Plant health monitoring",
      "Disease detection and alerts",
      "Mobile and web-based monitoring",
      "Smart recommendations for plant care",
    ],
    trust: ["Edge + cloud hybrid architecture", "AI-driven disease detection", "Built for sustainable urban living"],
    tech: ["IoT sensors", "Computer vision", "Automation systems", "Web & mobile integration"],
    meta: {
      industry: "Smart Homes & Urban Sustainability",
      platform: "IoT + Mobile/Web App",
      deployment: "Edge + Cloud Hybrid",
      category: "Environmental IoT",
    },
    psi: [
      {
        label: "The Challenge",
        body: "Maintaining healthy plants requires consistent monitoring of soil conditions, watering schedules and early disease signs — effort most households can't sustain manually.",
      },
      {
        label: "The Solution",
        body: "Integrates sensors, IoT connectivity and AI-driven insights to continuously monitor environmental conditions, automate irrigation and detect potential plant diseases early.",
      },
      {
        label: "The Outcome",
        body: "Conserves water and resources, reduces manual gardening effort, and improves plant health through smart, data-driven care recommendations.",
      },
    ],
  },
];

export const getProduct = (slug: string): Product | undefined => PRODUCTS.find((p) => p.slug === slug);