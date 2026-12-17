export const teamExperience = {
  headline: "Our Experience",
  description: "Our team of Chartered Accountants, licensed tax practitioners and Environmental Scientists blends climate research, financial and tax expertise and environmental data to deliver practical solutions that connect technical insights with strategic business goals across industries.",
  pillars: [
    {
      id: 1,
      title: "Industry Experience",
      description: "Global sector experience (mining, agriculture, energy, financial), covering international listings. Expertise covers managing SOX controls, committee membership, and high-level advisory with national governments and the UN.",
      color: "forest",
    },
    {
      id: 2,
      title: "Financial Expertise",
      description: "Extensive experience in sustainability and financial assurance for industry leaders, advisory work for first-time CSRD reporters, and assurance readiness engagements, across regulatory frameworks like GRI, Responsible Sourcing, ISSB and CSRD.",
      color: "accent",
    },
    {
      id: 3,
      title: "Environmental Science",
      description: "Experience with global energy systems, scenario development, global climate models, and corporate climate action analysis. Demonstrated expertise in tracking, processing, and analyzing climate commitments from over 10,000 companies worldwide, providing valuable insights into diverse climate strategies and pathways.",
      color: "sage",
    },
  ],
};

export const vennDiagramData = {
  topCircle: {
    title: "Industry Experience",
    items: [
      "Mining & Resources",
      "Financial Services",
      "Agriculture & Food",
      "Manufacturing",
      "Retail & Consumer",
      "Technology",
    ],
  },
  bottomLeftCircle: {
    title: "Financial Expertise",
    items: [
      "Chartered Accountants",
      "Financial Reporting",
      "Investor Relations",
      "Risk Quantification",
      "Audit & Assurance",
      "Tax & Accounting",
    ],
  },
  bottomRightCircle: {
    title: "Environmental Science",
    items: [
      "Climate Research",
      "Emissions Accounting",
      "Climate Modeling",
      "Sustainability Metrics",
      "Data Analysis",
    ],
  },
  intersection: {
    title: "Practical Solutions",
    description: "Where financial rigor meets environmental expertise, grounded in real-world industry knowledge.",
  },
};

export default teamExperience;
