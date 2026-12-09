import type { SkillGroup } from "@/types/content";

export const skills: SkillGroup[] = [
  {
    label: "Visualization",
    items: ["Power BI", "Matplotlib", "Seaborn"],
  },
  {
    label: "Databases",
    items: ["SQL Server", "MySQL", "Node.js"],
  },
  {
    label: "AI / Data",
    items: ["Python", "Pandas", "NumPy", "scikit-learn"],
  },
  {
    label: "Tools",
    items: ["Excel", "GitHub", "VS Code", "Jupyter"],
  },
];

export const focus =
  "Currently focused on Python-based data cleaning, Power BI dashboards, and analytics engineering.";

export const techMarquee = [
  { label: "Power BI", className: "text-[22px] font-semibold tracking-[-0.02em]" },
  { label: "Python", className: "text-[24.2px] font-bold tracking-[-0.03em]" },
  { label: "SQL Server", className: "text-[19.8px] font-medium tracking-[0.02em]" },
  { label: "MySQL", className: "text-[19.8px] font-semibold tracking-[0.04em]" },
  { label: "Pandas", className: "text-[22px] font-medium tracking-[-0.02em]" },
  { label: "Matplotlib", className: "text-[19.8px] font-medium" },
  { label: "Seaborn", className: "text-[19.8px] font-medium" },
  { label: "Jupyter", className: "text-[22px] font-semibold" },
  { label: "Node.js", className: "text-[19.8px] font-medium tracking-[0.02em]" },
];
