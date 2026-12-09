import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "crime-data-eda",
    title: "Messy Crime Dataset — Cleaning & EDA",
    tags: ["PYTHON", "POWER BI"],
    summary:
      "Cleaned and explored 5,250 crime records with 30+ quality issues, then turned the validated data into an exploratory view of crime type, severity, and district trends.",
    impact: {
      value: "5,250 records",
      label: "30+ quality issues resolved across duplicates, missing values, and malformed coordinates.",
    },
    preview: "/images/projects/crime.svg",
    previewAlt: "Crime data cleaning dashboard with district incidents and data quality checks",
    href: "/work/crime-data-eda",
    externalUrl: "https://lnkd.in/p/ge-kCznA",
    year: "2026",
    role: "Data Analyst",
    stack: ["Python", "Pandas", "NumPy", "Power BI", "VS Code"],
    caseStudy: {
      problem:
        "The dataset contained 5,250 crime records with duplicates, missing values, malformed coordinates, inconsistent categorical values, and mixed datetime formats. Before any analysis, the data needed to become trustworthy.",
      approach: [
        "Removed duplicates and handled missing values without dropping useful signal.",
        "Standardized categorical values and corrected mixed datetime formats with Python.",
        "Validated coordinates and final records against explicit quality rules.",
      ],
      outcome:
        "A validated dataset and exploratory analysis of crime type, severity, and district trends — with the quality caveats documented instead of hidden.",
      reflection:
        "The analysis only became useful after the cleaning rules were explicit. A dataset is not ready because it loads; it is ready because its assumptions are checkable.",
    },
  },
  {
    slug: "ecommerce-sales-pipeline",
    title: "E-Commerce Sales Pipeline & Insights",
    tags: ["PYTHON", "SEABORN"],
    summary:
      "Built an end-to-end pipeline from messy Kaggle source tables to a unified analytical dataset and a clear set of revenue, geography, and payment insights.",
    impact: {
      value: "3 tables merged",
      label: "Orders, customers, and payments unified into one analytical dataset with revenue metrics.",
    },
    preview: "/images/projects/ecommerce.svg",
    previewAlt: "E-commerce revenue dashboard with monthly trend and geographic order density",
    href: "/work/ecommerce-sales-pipeline",
    externalUrl: "https://lnkd.in/gN89e5ms",
    year: "2026",
    role: "Data Analyst",
    stack: ["Python", "Pandas", "NumPy", "Seaborn", "VS Code"],
    caseStudy: {
      problem:
        "Orders, customers, and payments lived in isolated source tables. Revenue could not be compared across months or regions without manual reconciliation.",
      approach: [
        "Merged the isolated Orders, Customers, and Payments tables into a master analytical dataset.",
        "Engineered revenue metrics that account for discounts and seasonal trends.",
        "Built strategic visualizations for geographic order density and payment preferences.",
      ],
      outcome:
        "A single analytical dataset with monthly revenue trends, product performance, and payment behavior available for decision-making.",
      reflection:
        "The useful part was not the merge itself, but agreeing on one definition of revenue before building the charts.",
    },
  },
  {
    slug: "cafe-sales-dashboard",
    title: "Cafe Sales Cleaning & Dashboard",
    tags: ["PANDAS", "MATPLOTLIB"],
    summary:
      "An end-to-end data analytics project covering string normalization, cross-imputation, anomaly handling, and exploratory visualization for a cafe sales dataset.",
    impact: {
      value: "Cross-imputation",
      label: "Missing values reconstructed from Quantity, Price Per Unit, and Total Spent.",
    },
    preview: "/images/projects/cafe.svg",
    previewAlt: "Cafe sales dashboard with top items, revenue bars, and data quality summary",
    href: "/work/cafe-sales-dashboard",
    externalUrl: "https://github.com/Makhall/Cafe-Sales-Pipeline",
    year: "2026",
    role: "Data Analyst",
    stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "VS Code"],
    caseStudy: {
      problem:
        "Revenue strings and location categories were inconsistent, item names were missing, and several numeric fields contained anomalies that made simple aggregation unreliable.",
      approach: [
        "Normalized complex revenue strings and location categories with string and regex rules.",
        "Imputed missing values through inter-column relationships between Quantity, Price Per Unit, and Total Spent.",
        "Mapped missing item names deterministically from unique price-per-unit values.",
        "Dropped unresolved anomalies and standardized data types for analysis.",
      ],
      outcome:
        "An analysis-ready cafe sales dataset and exploratory views of item performance, revenue patterns, and data quality.",
      reflection:
        "Imputation is a modeling decision, not a cleanup checkbox. Every filled value should have a rule someone else can audit.",
    },
  },
  {
    slug: "retail-sales-dashboard",
    title: "Dirty Retail Sales — Imputation & Dashboard",
    tags: ["PANDAS", "DASHBOARD"],
    summary:
      "Transformed a messy retail dataset into a validated 90-day sales performance dashboard covering revenue, discounts, and payment methods.",
    impact: {
      value: "90-day dashboard",
      label: "A 4-panel view of recent revenue, discounts, and payment behavior.",
    },
    preview: "/images/projects/retail.svg",
    previewAlt: "Retail sales dashboard with revenue, discount, and payment panels",
    href: "/work/retail-sales-dashboard",
    externalUrl: "https://lnkd.in/p/gZq6Mp6G",
    year: "2026",
    role: "Data Analyst",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn", "Data Cleaning"],
    caseStudy: {
      problem:
        "The retail dataset had missing prices, quantities, total-spend values, and product names. A raw aggregation would have understated or distorted recent performance.",
      approach: [
        "Cross-imputed missing values across Price, Quantity, and Total Spent using their mathematical relationships.",
        "Reconstructed missing product names with multi-condition lookups on Category and Price Per Unit.",
        "Filtered to a rolling 90-day window to focus the dashboard on recent trends.",
        "Built a four-panel Matplotlib and Seaborn dashboard for revenue, discounts, and payment methods.",
      ],
      outcome:
        "A validated 90-day sales view that made recent revenue, discount behavior, and payment preferences visible in one place.",
      reflection:
        "A dashboard is only as good as the rows behind it. The imputation rules and exclusions need to travel with the chart.",
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
