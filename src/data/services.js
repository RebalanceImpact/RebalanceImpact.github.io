import { BarChart3, FileText, Target, Users, Database, LineChart } from 'lucide-react';

export const services = [
  {
    id: 1,
    title: "Strategy & Advisory",
    description: "Sustainability strategy tied to your business goals, your risks and what your stakeholders expect.",
    icon: Target,
    href: "/esg-services/",
  },
  {
    id: 2,
    title: "Annual & Impact Reporting",
    description: "Integrated, annual, sustainability and impact reports, drafted faster with RebalanceReporting and checked by our team.",
    icon: FileText,
    href: "/rebalance-reporting/",
  },
  {
    id: 3,
    title: "Data & Analytics",
    description: "Data collection, checks and dashboards that turn scattered figures into something you can report on and use.",
    icon: Database,
    href: "/data-kpis/",
  },
  {
    id: 4,
    title: "KPI Development",
    description: "KPIs that measure what matters to your business and show the impact you are having.",
    icon: BarChart3,
    href: "/data-kpis/",
  },
  {
    id: 5,
    title: "Stakeholder Engagement",
    description: "Clear communication with investors, staff and communities, based on figures you can stand behind.",
    icon: Users,
    href: "/esg-services/",
  },
  {
    id: 6,
    title: "Performance Tracking",
    description: "Progress against your targets, tracked through the year rather than pieced together at year-end.",
    icon: LineChart,
    href: "/data-kpis/",
  },
];

export const coreServices = [
  {
    id: 1,
    title: "Reporting & Disclosure",
    image: "/assets/images/library.jpg",
    description: "We help you prepare annual and sustainability reports that meet regulatory requirements and what your stakeholders expect: accurate data, a sound materiality assessment and a clear account of your financial and sustainability performance.",
    // How the reports are drafted, with a link to the product page
    note: "We draft annual and impact reports in RebalanceReporting, our own reporting workspace: your data and past reports become a first draft, every figure is traced to its source, and your team reviews and signs off in one place.",
    features: [
      "Framework alignment and GAP Assessments (ISSB, IFRS S1 & S2, GRI, SASB etc.)",
      "Double Materiality & Assurance Readiness Assessments",
      "Climate forecasting and financial quantification (ISSB and CSRD)",
      "Integrated, Annual & Sustainability Report Compilation & Review",
    ],
    link: { label: "See how RebalanceReporting works", href: "/rebalance-reporting/" },
  },
  {
    id: 2,
    title: "Data Management & Analytics",
    image: "/assets/images/dashboard-climate-risk.jpg",
    imageWidth: 1360,
    imageHeight: 1405,
    // A screenshot of the demo dashboard on Data Solutions, shown in a window frame and linked to it
    screenshot: true,
    imageAlt: "The climate risk view of our demo sustainability dashboard, rating each site for drought, water stress, heat, flooding and storms",
    imageHref: "/data-kpis/#dashboard",
    description: "We bring scattered data into one place, put clear checks and ownership around it, and build dashboards that make complex information easy to read.",
    features: [
      "Data Capture, Digitisation & Centralisation",
      "Customised Dashboards & Data Analytics",
      "Target Setting & Performance Tracking",
      "Data-Driven Scenario Modeling",
    ],
    link: { label: "Explore Data Solutions", href: "/data-kpis/" },
  },
  {
    id: 3,
    title: "Strategic Advisory",
    image: "/assets/images/forest_path.jpg",
    description: "We help you build sustainability into your business strategy: finding the opportunities, managing the risks and setting out a roadmap where financial and sustainability goals support each other.",
    features: [
      "Integrated strategy development",
      "Control Environment Design & Review",
      "Risk assessment & Opportunity identification",
      "Development of Standard Operating Procedures (SOPs)",
    ],
  },
];

export default services;
