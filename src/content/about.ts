import type { Capability } from "@/types/content";

export const about = {
  image: "/about.jpg",
  imageAlt: "Siddiq Makhalli",
  role: "Data Analyst",
  headline: "I transform messy data into actionable intelligence.",
  paragraphs: [
    "I am a Data Analyst with a background in Mathematics, driven by the challenge of finding order in chaos. I specialize in building robust ETL pipelines and creating clear, strategic visualizations that help businesses make accurate decisions.",
    "Currently, I focus on Python-based data cleaning, report automation, and clear Power BI dashboards — bridging the gap between raw datasets and high-value insights.",
  ],
};

export const capabilities: Capability[] = [
  { label: "Data Cleaning", value: "Python / Pandas / NumPy" },
  { label: "Visualization", value: "Power BI / Matplotlib / Seaborn" },
  { label: "Databases", value: "SQL Server / MySQL / Node.js" },
  {
    label: "Interests",
    value:
      "Web Dev / AI / Data Engineering / Machine Learning / BI / Predictive Analytics / Pipeline Automation",
  },
];
