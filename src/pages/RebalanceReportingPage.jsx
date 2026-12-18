import { useRef, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Clock, TrendingUp, Repeat, Users, ShieldCheck, History,
  Quote, FileSearch, Sparkles, LayoutDashboard, PlayCircle, Sprout, BookOpen,
  Shield, Globe, FileCheck,
} from 'lucide-react';
import { PageWrapper, SEOHead } from '../components/layout';
import { Container, SectionHeading, Card, Button, InkRule } from '../components/ui';
import CTABanner from '../components/shared/CTABanner';
import IndexList from '../components/shared/IndexList';
import VideoPlayer from '../components/shared/VideoPlayer';
import PageContents from '../components/page-specific/reporting/PageContents';
import StepViewer from '../components/page-specific/rebalance-reporting/StepViewer';
import RotatingWord from '../components/page-specific/rebalance-reporting/RotatingWord';
import SchemaMarkup, { generateWebPageSchema, generateBreadcrumbSchema } from '../components/SchemaMarkup';
import { pageMetadata } from '../config/siteMetadata';
import { variants, transitions } from '../config/motion';
import {
  rebalanceReportingImages,
  reportTypes,
  reportTypeOrder,
  defaultReportType,
  reportingBenefits,
  reportingStandards,
  reportingApproach,
  reportTypesCovered,
} from '../data/rebalanceReporting';

/**
 * RebalanceReporting page: the product, and Rebalance Impact's reporting services.
 * A toggle under the intro switches the product sections between annual reports (default)
 * and impact reports; /rebalance-reporting/?report=impact opens on impact reports.
 * The sections after "What you get" (why reporting matters, standards, our approach) are the
 * same for both, and came from the former Annual Reporting page (/sustainable-reporting/).
 */
const PAGE_PATH = '/rebalance-reporting/';
const PAGE_URL = `https://www.rebalanceimpact.com${PAGE_PATH}`;
const REPORT_PARAM = 'report';

const pageSchema = generateWebPageSchema({
  name: pageMetadata.rebalanceReporting.title,
  description: pageMetadata.rebalanceReporting.description,
  url: PAGE_URL,
  breadcrumb: generateBreadcrumbSchema([
    { name: 'Home', url: 'https://www.rebalanceimpact.com/' },
    { name: 'RebalanceReporting', url: PAGE_URL },
  ]),
});

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "RebalanceReporting",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "AI-driven drafting and workspace for integrated, annual, sustainability and impact reports, with every figure traced to its source, compliance checked against chosen standards, and expert review and sign-off.",
  "url": PAGE_URL,
  "creator": {
    "@type": "Organization",
    "name": "Rebalance Impact",
    "url": "https://www.rebalanceimpact.com/"
  }
};

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to Create an Integrated Annual Report",
  "description": "How we develop integrated reports that meet stakeholder expectations and regulatory requirements.",
  "step": [
    { "@type": "HowToStep", "name": "Framework Selection", "text": "Choose the appropriate reporting frameworks (GRI, SASB, ISSB, etc.) based on your industry, stakeholders, and regulatory requirements." },
    { "@type": "HowToStep", "name": "Materiality Assessment", "text": "Identify the topics most relevant to your organization and stakeholders through a structured materiality assessment." },
    { "@type": "HowToStep", "name": "Data Collection", "text": "Gather quantitative and qualitative data across environmental, social, and governance dimensions with quality assurance measures." },
    { "@type": "HowToStep", "name": "Report Development", "text": "Structure and write the report content, ensuring compliance with chosen frameworks while telling a compelling story." },
    { "@type": "HowToStep", "name": "Stakeholder Review", "text": "Engage key stakeholders in reviewing the report for accuracy, completeness, and alignment with expectations." },
    { "@type": "HowToStep", "name": "Assurance & Publication", "text": "Obtain third-party assurance if required and publish the report through appropriate channels." }
  ]
};

// "Reporting" and the looping tagline word use the site accent (the Get a Quote button colour);
// the app icon tile colour comes from the product video
const WORDMARK_ORANGE = 'text-accent-soft';
const ICON_TILE = 'bg-cream';

// Words that loop, one a second, after "Your report. Your voice."
const TAGLINE_WORDS = ['Sooner.', 'Clearer.', 'Credible.', 'Memorable.', 'Together.'];

// Icons named in the data file
const ICONS = {
  Sprout, BookOpen, ShieldCheck, History, Quote, FileSearch, TrendingUp, Shield, Globe, FileCheck,
};

const valueProps = [
  {
    icon: Clock,
    title: 'Time back for what matters',
    description: 'Less time drafting text and designing pages, more time reviewing and improving your impact.',
  },
  {
    icon: TrendingUp,
    title: 'Lower reporting costs',
    description: 'Fewer hours on writing and layout keeps budgets focused on insight, not production.',
  },
  {
    icon: Repeat,
    title: 'Repeatable, year after year',
    description: 'The same structure and method every cycle, so each report builds on the last.',
  },
  {
    icon: Users,
    title: 'Expert review on every report',
    description: 'Our Chartered Accountants and Environmental Scientists review every draft with you.',
  },
];

const formatTime = (seconds) => {
  const whole = Math.round(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
};

const ImpactOverview = ({ overview }) => (
  <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 items-center">
    <div>
      <SectionHeading
        label={overview.label}
        title={overview.title}
        subtitle={overview.subtitle}
        align="left"
        className="mb-8"
      />
      <div className="relative bg-white rounded-md p-6 pl-7 border border-forest-deep/10 overflow-hidden">
        <div className="absolute top-0 left-0 w-1.5 h-full bg-accent" />
        <p className="font-sans font-bold text-forest-deep mb-1">{overview.callout.title}</p>
        <p className="text-charcoal-light text-sm leading-relaxed">{overview.callout.text}</p>
      </div>
    </div>

    <div className="grid sm:grid-cols-2 gap-4">
      {overview.reasons.map((reason, index) => {
        const isFirst = index === 0;
        const isLast = index === overview.reasons.length - 1;
        return (
          <motion.div
            key={reason.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className={index % 2 === 1 ? 'sm:translate-y-10' : ''}
          >
            <Card
              variant={isFirst ? 'dark' : 'flat'}
              padding="large"
              className={`h-full ${isFirst ? '' : 'border border-forest/10'}`}
            >
              <span
                className={`w-10 h-10 flex items-center justify-center font-display text-lg mb-5 ${
                  isFirst
                    ? 'bg-white text-forest-deep'
                    : isLast
                      ? 'bg-accent text-white'
                      : 'bg-forest-deep text-white'
                }`}
              >
                {reason.number}
              </span>
              <h3 className={`font-display text-2xl mb-2 ${isFirst ? 'text-white' : 'text-forest-deep'}`}>
                {reason.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isFirst ? 'text-sand-light/85' : 'text-charcoal-light'}`}>
                {reason.description}
              </p>
            </Card>
          </motion.div>
        );
      })}
    </div>
  </div>
);

const AnnualOverview = ({ overview }) => (
  <>
    <SectionHeading
      label={overview.label}
      title={overview.title}
      subtitle={overview.subtitle}
      className="mb-16"
    />
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10">
      {overview.features.map((feature, index) => {
        const Icon = ICONS[feature.icon];
        return (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={['', 'lg:mt-10', 'lg:mt-20', 'lg:mt-30'][index % 4]}
          >
            <Icon className="w-8 h-8 text-accent mb-6" strokeWidth={1.25} aria-hidden="true" />
            <InkRule mark={false} className="mb-6" />
            <h3 className="font-sans font-bold text-lg text-forest-deep mb-2">
              {feature.title}
            </h3>
            <p className="text-charcoal-light leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        );
      })}
    </div>
    <div className="mt-16 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3">
      <span className="text-sm font-semibold text-charcoal-light">
        Standards we work with
      </span>
      <ul className="flex flex-wrap justify-center gap-2">
        {overview.standards.map((standard) => (
          <li
            key={standard}
            className="px-3 py-1 rounded-sm border border-forest-deep/15 bg-white text-sm font-medium text-forest-deep"
          >
            {standard}
          </li>
        ))}
      </ul>
    </div>
  </>
);

const RebalanceReportingPage = () => {
  const videoRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [reportType, setReportType] = useState(defaultReportType);
  // Fade the content in on a switch, but not on first load
  const [hasSwitched, setHasSwitched] = useState(false);

  // The prerendered page shows the default; a ?report= link switches after it loads
  useEffect(() => {
    const fromLink = searchParams.get(REPORT_PARAM);
    if (fromLink && fromLink !== defaultReportType && reportTypes[fromLink]) {
      setReportType(fromLink);
    }
    // Only on first load: later changes come from the toggle itself
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectReportType = (type) => {
    if (type === reportType) return;
    setReportType(type);
    setHasSwitched(true);
    setSearchParams(type === defaultReportType ? {} : { [REPORT_PARAM]: type }, { replace: true });
  };

  const content = reportTypes[reportType];
  const video = content.video;

  const pageSections = [
    { id: 'video', label: 'Watch the video' },
    { id: 'report-overview', label: content.overview.navLabel },
    { id: 'how-it-works', label: 'How it works' },
    { id: 'finished-report', label: 'The finished report' },
    { id: 'why-rebalance-reporting', label: 'Why RebalanceReporting' },
    { id: 'what-you-get', label: 'What you get' },
    { id: 'why-reporting-matters', label: 'Why reporting matters' },
    { id: 'standards', label: 'Standards we work with' },
    { id: 'our-approach', label: 'Our approach' },
  ];

  return (
    <PageWrapper>
      <SEOHead
        title={pageMetadata.rebalanceReporting.title}
        description={pageMetadata.rebalanceReporting.description}
        canonicalPath={PAGE_PATH}
        ogImage={rebalanceReportingImages.ogImage}
      />
      <SchemaMarkup schemas={[pageSchema, softwareSchema, howToSchema]} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-forest-deep noise-overlay">
        <div className="absolute inset-0 bg-gradient-to-br from-forest-deep/90 via-forest/80 to-forest-light/70" />
        {/* Arcs, as in the video */}
        <div aria-hidden="true" className="absolute -right-40 -bottom-56 w-[40rem] h-[40rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-8 -bottom-80 w-[34rem] h-[34rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -left-48 -top-40 w-[30rem] h-[30rem] rounded-full border border-white/5" />

        <Container className="relative z-10 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+5rem)] pb-44 md:pb-64 text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={variants.fadeUp}
            transition={transitions.default}
          >
            <div className={`w-20 h-20 md:w-24 md:h-24 mx-auto mb-8 rounded-md ${ICON_TILE} shadow-lg flex items-center justify-center`}>
              <img
                src={rebalanceReportingImages.logoMark}
                alt=""
                width="200"
                height="200"
                className="w-[82%] h-auto"
              />
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-white leading-tight">
              Rebalance<span className={WORDMARK_ORANGE}>Reporting</span>
            </h1>
            <p className="mt-3 text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-sand-light/70">
              By Rebalance Impact
            </p>
            <p className="mt-8 font-display text-2xl md:text-3xl text-sand-light">
              Your report. Your voice.{' '}
              <RotatingWord words={TAGLINE_WORDS} className={WORDMARK_ORANGE} />
            </p>
            <p className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-sand-light/85 leading-relaxed">
              AI-driven drafting and a shared workspace for annual and impact reports. Drafted in your
              voice from your data, then refined, reviewed and signed off by your team and ours.
            </p>

            {/* Report type toggle: switches the video and everything below it */}
            <div
              role="group"
              aria-label="Choose a report type"
              className="mt-10 inline-flex p-1 rounded-md bg-white/10 border border-white/20 backdrop-blur-sm"
            >
              {reportTypeOrder.map((type) => {
                const Icon = ICONS[reportTypes[type].icon];
                const isActive = type === reportType;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectReportType(type)}
                    className={`inline-flex items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3 rounded-sm text-sm sm:text-base font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? 'bg-white text-forest-deep'
                        : 'text-sand-light/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                    {reportTypes[type].label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Video, overlapping the hero */}
      <section id="video" className="relative z-10 -mt-32 md:-mt-48 pb-16 md:pb-20 bg-transparent scroll-mt-28">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transitions.default, delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            {/* Keyed so a switch stops the other video and shows the new poster */}
            <VideoPlayer
              key={reportType}
              ref={videoRef}
              src={video.src}
              poster={video.poster}
              title={video.title}
              duration={video.duration}
              lightPoster
              className="shadow-2xl ring-1 ring-black/5"
            />
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="text-xs font-semibold text-accent-hover uppercase tracking-wider mr-1">
                Jump to
              </span>
              {video.chapters.map((chapter) => (
                <button
                  key={chapter.label}
                  type="button"
                  onClick={() => videoRef.current?.playFrom(chapter.time)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-forest/20 bg-white text-sm text-forest-deep hover:border-accent hover:text-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <PlayCircle className="w-4 h-4" aria-hidden="true" />
                  {chapter.label}
                  <span className="text-charcoal-light tabular-nums">{formatTime(chapter.time)}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Page contents: sticky dropdown on smaller screens, sidebar on large screens.
          Keyed by report type so they track the sections of the version on screen. */}
      <div className="xl:grid xl:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="xl:hidden sticky top-[var(--header-h)] z-30 bg-white/95 backdrop-blur-sm border-y border-forest/10 shadow-sm">
          <Container>
            <PageContents key={reportType} sections={pageSections} variant="dropdown" />
          </Container>
        </div>
        <aside className="hidden xl:block bg-cream border-r border-forest/10">
          <div className="sticky top-[calc(var(--header-h)+2rem)] px-6 py-10">
            <PageContents key={reportType} sections={pageSections} />
          </div>
        </aside>

        <div className="min-w-0">
        <motion.div
          key={reportType}
          initial={hasSwitched ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Why this report */}
          <section id="report-overview" className="py-20 md:py-28 bg-sand-light scroll-mt-32 xl:scroll-mt-20">
            <Container>
              {reportType === 'impact'
                ? <ImpactOverview overview={content.overview} />
                : <AnnualOverview overview={content.overview} />}
            </Container>
          </section>

          {/* How It Works */}
          <section id="how-it-works" className="py-20 md:py-28 bg-cream scroll-mt-32 xl:scroll-mt-20">
            <Container>
              <SectionHeading
                title="From your files to a finished report"
                subtitle={content.howItWorks.subtitle}
                className="mb-16"
              />
              <StepViewer groups={content.howItWorks.steps} />
            </Container>
          </section>

          {/* The Finished Report */}
          <section id="finished-report" className="py-20 md:py-28 bg-sand-light scroll-mt-32 xl:scroll-mt-20">
            <Container>
              <SectionHeading
                title="Every page designed in your brand"
                subtitle={content.finished.subtitle}
                className="mb-16"
              />
              <div className="grid lg:grid-cols-2 gap-8">
                {content.finished.samples.map((sample, index) => (
                  <motion.figure
                    key={sample.src}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15, duration: 0.6 }}
                  >
                    <img
                      src={sample.src}
                      alt={sample.alt}
                      width={sample.width}
                      height={sample.height}
                      loading="lazy"
                      className="w-full h-auto"
                    />
                    <figcaption className="mt-3 text-center text-sm text-charcoal-light">
                      {sample.caption}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>
              {/* The report's contents, like the contents page of the report itself */}
              <div className="mt-16">
                <p className="flex items-center gap-2.5 text-sm font-semibold text-charcoal-light mb-5">
                  <span aria-hidden="true" className="w-2 h-2 bg-accent" />
                  {content.finished.chaptersLabel}
                </p>
                <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 border-t border-forest-deep/15">
                  {content.finished.chapters.map((chapter, index) => (
                    <motion.li
                      key={chapter}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06, duration: 0.5 }}
                      className="group py-5 pr-4 border-b border-forest-deep/15 lg:border-b-0"
                    >
                      <span className="block font-display text-3xl leading-none text-sage transition-colors duration-300 group-hover:text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="block mt-3 font-semibold text-forest-deep leading-snug">{chapter}</span>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </Container>
          </section>

          {/* Why RebalanceReporting */}
          <section id="why-rebalance-reporting" className="py-20 md:py-28 bg-forest-deep text-white relative overflow-hidden scroll-mt-32 xl:scroll-mt-20">
            <div className="absolute inset-0 noise-overlay" />
            <Container className="relative z-10">
              <SectionHeading
                title="More time for review and impact"
                subtitle="With the drafting taken care of, your team can focus on accuracy, insight and impact."
                theme="dark"
                className="mb-16"
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {valueProps.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <item.icon className="w-8 h-8 text-accent-soft mb-6" strokeWidth={1.25} aria-hidden="true" />
                    <InkRule theme="dark" mark={false} className="mb-6" />
                    <h3 className="font-sans font-bold text-lg text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sand-light/80 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </Container>
          </section>

          {/* What You Get */}
          <section id="what-you-get" className="py-20 md:py-28 bg-cream scroll-mt-32 xl:scroll-mt-20">
            <Container>
              <SectionHeading
                title="Smart drafting, one shared portal"
                className="mb-16"
              />
              <div className="grid lg:grid-cols-2 gap-8">
                {[
                  { icon: Sparkles, title: 'How your draft is built', items: content.capabilities.draft },
                  { icon: LayoutDashboard, title: 'Your team portal', items: content.capabilities.portal },
                ].map((group, index) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                  >
                    <Card variant="default" padding="large" className="h-full">
                      <div className="flex items-center gap-4 mb-6">
                        <group.icon className="w-7 h-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                        <h3 className="font-display font-normal text-2xl text-forest-deep">
                          {group.title}
                        </h3>
                      </div>
                      <ul className="border-t border-forest-deep/10">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-baseline gap-4 py-3 border-b border-forest-deep/10 text-charcoal">
                            <span aria-hidden="true" className="w-3 h-px bg-accent flex-shrink-0 translate-y-[-0.3em]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </motion.div>
                ))}
              </div>
              <div className="text-center mt-12">
                <Button href="/sustainability/#contact-and-quote" variant="primary" icon={ArrowRight}>
                  Request a Demo
                </Button>
              </div>
            </Container>
          </section>
        </motion.div>

        {/* The same for both report types from here on */}

        {/* Why Reporting Matters */}
        <section id="why-reporting-matters" className="py-20 md:py-28 bg-sand-light scroll-mt-32 xl:scroll-mt-20">
          <Container>
            <SectionHeading
              title="Why reporting matters"
              subtitle="A good report shows investors, regulators and your own people where the business stands and where it is going."
              layout="split"
              className="mb-12 md:mb-16"
            />
            <IndexList items={reportingBenefits} columns={2} />
          </Container>
        </section>

        {/* Standards */}
        <section id="standards" className="py-20 md:py-28 bg-cream scroll-mt-32 xl:scroll-mt-20">
          <Container>
            <SectionHeading
              title="Reporting standards we work with"
              subtitle="There are many frameworks, and they overlap. We help you work out which apply to you, and every RebalanceReporting draft is checked against the standards you report to."
              layout="split"
              className="mb-12 md:mb-16"
            />
            <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14">
              {reportingStandards.map((standard, index) => (
                <motion.li
                  key={standard.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
                  className="group relative py-8 border-t border-forest-deep/15"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -top-px h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100"
                  />
                  <p className="font-display text-5xl leading-none text-forest-deep transition-colors duration-300 group-hover:text-accent">
                    {standard.name}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-charcoal">
                    {standard.fullName}
                  </p>
                  <p className="mt-2 text-charcoal-light text-sm leading-relaxed">
                    {standard.description}
                  </p>
                </motion.li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Our Approach */}
        <section id="our-approach" className="py-20 md:py-28 bg-forest-deep text-white relative overflow-hidden scroll-mt-32 xl:scroll-mt-20">
          <div className="absolute inset-0 noise-overlay" />
          <Container className="relative z-10">
            <SectionHeading
              title="How we help"
              subtitle="From first assessment to assurance, our Chartered Accountants and Environmental Scientists guide every report."
              theme="dark"
              className="mb-8"
            />
            <ul className="flex flex-wrap justify-center gap-2 mb-16" aria-label="Reports we cover">
              {reportTypesCovered.map((type) => (
                <li
                  key={type}
                  className="px-4 py-1.5 rounded-sm bg-white/5 border border-white/20 text-sm font-medium text-sand-light"
                >
                  {type}
                </li>
              ))}
            </ul>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <IndexList
                items={reportingApproach.map((title) => ({ title }))}
                theme="dark"
                className="border-b border-white/15"
              />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative border-t-2 border-accent-soft bg-white/5 rounded-md p-8 lg:p-10"
              >
                <p className="font-display text-2xl leading-relaxed mb-6 text-balance">
                  Every figure traced to its source, every claim checked against the standards.
                </p>
                <p className="text-sand-light/80">
                  Our reporting experts review each report before it reaches you, so your assurer
                  can follow how every number was reached.
                </p>
              </motion.div>
            </div>
          </Container>
        </section>
        </div>
      </div>

      <CTABanner
        title="Talk to us about your next report"
        subtitle={content.cta}
        ctaText="Get in Touch"
        ctaHref="/sustainability/#contact-and-quote"
      />
    </PageWrapper>
  );
};

export default RebalanceReportingPage;
