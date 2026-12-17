import { BarChart3, FileText, Target, Users, Database, LineChart } from 'lucide-react';

export const services = [
  {
    id: 1,
    title: "Strategy & Advisory",
    description: "Develop comprehensive strategies aligned with your business goals and stakeholder expectations.",
    icon: Target,
    href: "/esg-services/",
  },
  {
    id: 2,
    title: "Annual & Impact Reporting",
    description: "Expert guidance on integrated, annual, sustainability and impact reports, drafted faster with RebalanceReporting.",
    icon: FileText,
    href: "/rebalance-reporting/",
  },
  {
    id: 3,
    title: "Data & Analytics",
    description: "Transform your data into actionable insights with our data collection, analytics, and visualization solutions.",
    icon: Database,
    href: "/data-kpis/",
  },
  {
    id: 4,
    title: "KPI Development",
    description: "Establish meaningful metrics and KPIs that drive holistic performance and demonstrate impact.",
    icon: BarChart3,
    href: "/data-kpis/",
  },
  {
    id: 5,
    title: "Stakeholder Engagement",
    description: "Build trust through transparent communication and stakeholder-focused initiatives.",
    icon: Users,
    href: "/esg-services/",
  },
  {
    id: 6,
    title: "Performance Tracking",
    description: "Monitor and track your performance against targets with our comprehensive tracking solutions.",
    icon: LineChart,
    href: "/data-kpis/",
  },
];

export const coreServices = [
  {
    id: 1,
    title: "Reporting & Disclosure",
    image: "/assets/images/library.jpg",
    description: "We help organizations prepare comprehensive annual reports that meet regulatory requirements and stakeholder expectations. Our team ensures accurate data collection, materiality assessments, and clear communication of financial and sustainability performance.",
    features: [
      "Framework alignment and GAP Assessments (ISSB, IFRS S1 & S2, GRI, SASB etc.)",
      "Double Materiality & Assurance Readiness Assessments",
      "Climate forecasting and financial quantification (ISSB and CSRD)",
      "Integrated, Annual & Sustainability Report Compilation & Review",
    ],
  },
  {
    id: 2,
    title: "Data Management & Analytics",
    image: "/assets/images/generic_dashboard.png",
    description: "Transform scattered data into centralized, actionable insights. We implement robust data governance practices and build custom dashboards that make complex information accessible and meaningful.",
    features: [
      "Data Capture, Digitisation & Centralisation",
      "Customised Dashboards & Data Analytics",
      "Target Setting & Performance Tracking",
      "Data-Driven Scenario Modeling",
    ],
  },
  {
    id: 3,
    title: "Strategic Advisory",
    image: "/assets/images/forest_path.jpg",
    description: "Integrate sustainability into your core business strategy. We help identify opportunities, mitigate risks, and develop roadmaps that align financial and sustainability goals with long-term business success.",
    features: [
      "Integrated strategy development",
      "Control Environment Design & Review",
      "Risk assessment & Opportunity identification",
      "Development of Standard Operating Procedures (SOPs)",
    ],
  },
];

export default services;
