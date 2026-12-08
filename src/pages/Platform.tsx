import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import PageTransition from '@/components/layout/PageTransition';
import { useScheduleCall } from '@/contexts/ScheduleCallContext';
import { Button } from '@/components/ui/button';
import SprigOrb from '@/components/ui/SprigOrb';
import FilmSection from '@/components/sections/FilmSection';
import ProductStory from '@/components/sections/ProductStory';
import { films } from '@/data/films';
import { usePageTitle } from '@/lib/usePageTitle';
import {
  Database,
  Users,
  BookOpen,
  Brain,
  Plug,
  ArrowDown,
  ArrowRight,
  Shield,
  CheckCircle2,
  XCircle,
  Eye,
  Lock,
  RefreshCw,
} from 'lucide-react';

type VendorChip = {
  name: string;
  logo?: string;
};

type StackLayerProps = {
  step: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  vendors: VendorChip[];
  role: string;
  protocol?: string;
  isMentra?: boolean;
};

const LOGO_BASE = '/images/logos/partners';

const stackLayers: StackLayerProps[] = [
  {
    step: '01',
    title: 'District Source of Truth',
    icon: Database,
    vendors: [
      { name: 'PowerSchool', logo: `${LOGO_BASE}/powerschool.svg` },
      { name: 'Infinite Campus', logo: `${LOGO_BASE}/infinite-campus.png` },
      { name: 'Skyward', logo: `${LOGO_BASE}/skyward.png` },
      { name: 'Aeries', logo: `${LOGO_BASE}/aeries.png` },
    ],
    role: 'Student Information Systems store enrollments, schedules, and demographics — the district\'s authoritative roster.',
    protocol: 'OneRoster / nightly sync',
  },
  {
    step: '02',
    title: 'Identity + Access Layer',
    icon: Users,
    vendors: [
      { name: 'Clever', logo: `${LOGO_BASE}/clever.png` },
      { name: 'ClassLink', logo: `${LOGO_BASE}/classlink.webp` },
      { name: 'Google Workspace', logo: `${LOGO_BASE}/google-workspace.svg` },
      { name: 'Microsoft 365', logo: `${LOGO_BASE}/microsoft-365.png` },
    ],
    role: 'SSO and rostering services provision accounts, manage classroom membership, and broker single sign-on across tools.',
    protocol: 'OIDC / SSO',
  },
  {
    step: '03',
    title: 'Learning Management System',
    icon: BookOpen,
    vendors: [
      { name: 'Canvas', logo: `${LOGO_BASE}/canvas.svg` },
      { name: 'Schoology', logo: `${LOGO_BASE}/schoology.webp` },
      { name: 'Google Classroom', logo: `${LOGO_BASE}/google-classroom.png` },
      { name: 'Blackboard', logo: `${LOGO_BASE}/blackboard.png` },
    ],
    role: 'The LMS owns assignments, grading, teacher workflows, and course organization — the classroom hub.',
    protocol: 'LTI 1.3 Advantage',
  },
  {
    step: '04',
    title: 'Mentra — The Cognition Layer',
    icon: Brain,
    vendors: [],
    role: 'Mentra records how students work through a problem, not just their answers. An ontology defines what each signal means and how it may be used, and each student’s signals build up in their own knowledge graph. Teachers, and the partner systems a district approves, see insight drawn from it rather than raw data.',
    protocol: 'OAuth2 / Partner API',
    isMentra: true,
  },
  {
    step: '05',
    title: 'Partner Ecosystem',
    icon: Plug,
    vendors: [
      { name: 'Parent Platforms' },
      { name: 'Assessment Platforms' },
      { name: 'Research / Analytics' },
      { name: 'District MIS' },
    ],
    role: 'External systems consume Mentra\'s cognition metadata under scoped, district-governed API permissions to power dashboards, interventions, and longitudinal research.',
  },
];

const mentraInternals = [
  {
    title: 'The Capture Layer',
    description: 'Students work in Mentra’s modules: Guided Q&A, Investigations, Coding, the Signal & Noise game, open exploration, journaling and goals. Their attempts, revisions and reflections become learning signals, dozens of types across cognition, metacognition, engagement and emotion. These record how a student worked, not just their answers or grades.',
  },
  {
    title: 'The Ontology',
    description: 'A defined vocabulary for every signal: what it means, where it comes from, how sensitive it is, and whether AI is allowed to reason on it at all. Because Mentra serves children, these rules are where the safety boundary sits.',
  },
  {
    title: 'The Knowledge Graph',
    description: 'Each student has their own model that keeps the full history of their signals, linked by prerequisites, common confusions, misconceptions and transfer between contexts. It grows more complete as the student works.',
  },
  {
    title: 'Engine, AI, Human',
    description: 'Two things read the graph. Fixed rules decide what adults see, like whether help is fading as independent work holds up, so the result can be audited and is the same every time. Sprig grades individual tutoring replies as one input and writes the result up in plain prose. Teachers decide what to do with each suggestion on their own list. A student may already see a related suggestion of their own, which doesn’t wait for the teacher.',
  },
  {
    title: 'Delivery — into the LMS',
    description: 'LTI 1.3 Advantage puts Mentra inside Canvas, Schoology or Google Classroom: Deep Linking, OIDC Launch, NRPS roster sync and AGS grade passback, with comments on how the student worked attached to the grade. Nobody sees raw signals; each person sees what they can act on.',
  },
  {
    title: 'Delivery — out to partners',
    description: 'A versioned Partner API with OAuth2 + PKCE and scoped access, under rules the district sets, so approved parent platforms, assessment tools and research partners can receive insight safely.',
  },
];

const traditionalMetrics = [
  'What students completed',
  'Whether answers were correct',
  'Assignment scores',
];

const mentraMetrics = [
  'How students reasoned through a problem',
  'How much support they needed — and whether it faded',
  'How they responded to intervention',
  'How confidently and accurately they think',
  'How learning behaviors evolve over time',
];

const proofPoints = [
  {
    icon: Eye,
    title: 'We track the help, not just the answer',
    description: 'Every hint, worked example, and nudge a student gets is recorded — what kind, who gave it, how much it reduced the difficulty. That\'s what lets Mentra tell the difference between a student who solved it and a student who was walked through it.',
  },
  {
    icon: Lock,
    title: 'A parent\'s access is checked, not remembered',
    description: 'Every time a parent views their child\'s data, the system re-checks consent in that moment. It isn\'t cached, and it isn\'t a flag set once at signup.',
  },
  {
    icon: RefreshCw,
    title: 'Mentra checks its own blind spots',
    description: 'A recurring scan looks for places where the system\'s own model of a student might be drifting or incomplete — and routes anything it finds to a person to review. It never fixes itself silently.',
  },
];

type PrivacyCard = {
  title: string;
  today?: string;
  next?: string;
  body?: string;
};

// Every line here describes the running system. Re-check it, and the date under the cards, before editing.
const longTermPrivacy: PrivacyCard[] = [
  {
    title: 'Keep less',
    today: 'Raw learning signals, one set of records behind Mentra\'s insights, are deleted from our live database after 90 days. The insights drawn from them and some other activity records are kept longer.',
    next: 'An enforced deletion date for every kind of student record, including conversations with Sprig. We don\'t have a finish date yet.',
  },
  {
    title: 'Don\'t rest on one kind of mathematics',
    today: 'When Sprig sends a request to the company that provides its language model, the connection sets up its encryption with two methods together: today\'s and a new NIST standard (technical name: ML-KEM). Last checked on the live system December 7, 2026.',
    next: 'Move our other internal services, and switch on the ability to change sign-in keys with a setting. We don\'t have a finish date yet.',
  },
  {
    title: 'Say what we don\'t control',
    body: 'The company that provides Sprig\'s language model has to read a request to answer it, so encryption can\'t hide it from that company. It normally deletes what we send within 30 days, and can keep content its safety systems flag for up to two years. Some outside sign-in and class-list services didn\'t accept the new encryption when we tested them. And new encryption can\'t protect anything copied before it was switched on.',
  },
];

const standards = [
  { name: 'OneRoster', description: 'Nightly roster sync from the SIS' },
  { name: 'LTI 1.3 Advantage', description: 'Deep Linking, OIDC, NRPS roster, AGS grade passback' },
  { name: 'Rostering & SSO', description: 'Clever, ClassLink, Google, Microsoft' },
  { name: 'OAuth 2.0 + PKCE', description: 'Scoped partner API access' },
];

const StackLayer: React.FC<{ layer: StackLayerProps; index: number; isLast: boolean }> = ({
  layer,
  isLast,
}) => {
  const Icon = layer.icon;
  const baseCard =
    'relative rounded-2xl border p-6 sm:p-8 transition-all duration-300';
  const mentraCard =
    'bg-mentra-blue text-white border-mentra-blue shadow-xl ring-4 ring-mentra-blue/20 scale-100 sm:scale-[1.02]';
  const normalCard =
    'bg-white border-gray-200 hover:border-mentra-blue/40 hover:shadow-md';

  return (
    <div className="relative">
      <div className={`${baseCard} ${layer.isMentra ? mentraCard : normalCard}`}>
        <div className="flex items-start gap-4 sm:gap-6">
          <div
            className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center ${
              layer.isMentra ? 'bg-white/15' : 'bg-mentra-blue/10'
            }`}
          >
            <Icon
              className={`w-6 h-6 sm:w-7 sm:h-7 ${
                layer.isMentra ? 'text-white' : 'text-mentra-blue'
              }`}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <span
                className={`text-xs font-mono tracking-wider ${
                  layer.isMentra ? 'text-white/70' : 'text-gray-400'
                }`}
              >
                LAYER {layer.step}
              </span>
            </div>
            <h3
              className={`text-xl sm:text-2xl font-bold mb-3 ${
                layer.isMentra ? 'text-white' : 'text-gray-900'
              }`}
            >
              {layer.title}
            </h3>
            <p
              className={`text-sm sm:text-base leading-relaxed mb-4 ${
                layer.isMentra ? 'text-white/90' : 'text-gray-500'
              }`}
            >
              {layer.role}
            </p>
            {layer.vendors.length > 0 && (
            <div className="flex flex-wrap gap-2 items-center">
              {layer.vendors.map((v) => {
                if (v.logo && !layer.isMentra) {
                  return (
                    <div
                      key={v.name}
                      className="w-32 h-14 sm:w-36 sm:h-16 p-2 rounded-lg bg-white border border-gray-200 flex items-center justify-center"
                      title={v.name}
                    >
                      <img
                        src={v.logo}
                        alt={v.name}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                  );
                }
                return (
                  <span
                    key={v.name}
                    className={`text-xs sm:text-sm min-h-14 sm:min-h-16 px-3 sm:px-4 py-2 rounded-lg font-medium inline-flex items-center text-center ${
                      layer.isMentra
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-gray-50 text-gray-700 border border-gray-200'
                    }`}
                  >
                    {v.name}
                  </span>
                );
              })}
            </div>
            )}
          </div>
        </div>
      </div>

      {!isLast && (
        <div className="flex flex-col items-center py-3" aria-hidden="true">
          <div className="flex flex-col items-center gap-1">
            <ArrowDown className="w-5 h-5 text-gray-300" />
            {layer.protocol && (
              <span className="text-[11px] sm:text-xs font-mono text-gray-400 tracking-wide">
                {layer.protocol}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const Platform = () => {
  const { open: openScheduleCall } = useScheduleCall();
  usePageTitle('The Mentra Platform | Cognition Infrastructure for K–12');

  // This page is lazy-loaded, so the browser can look for a linked section before it exists.
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start', behavior: 'instant' as ScrollBehavior });
  }, [hash]);

  return (
    <PageTransition>
      <div className="min-h-screen font-rounded bg-white">
        <Header />

        {/* HERO */}
        <section className="relative bg-gradient-to-b from-mentra-blue/5 via-white to-white overflow-hidden" aria-labelledby="platform-hero-heading">
          <div
            className="absolute inset-0 bg-dot-grid opacity-50 pointer-events-none"
            aria-hidden="true"
          />
          <div className="mx-auto max-w-screen-xl px-4 py-24 sm:py-32 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left: text */}
              <div className="text-center lg:text-left space-y-8">
                <div className="space-y-6">
                  <h1
                    id="platform-hero-heading"
                    className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight text-balance"
                  >
                    The{' '}
                    <span className="bg-gradient-to-r from-mentra-blue to-growth-green bg-clip-text text-transparent">
                      Cognition
                    </span>{' '}
                    Infrastructure Layer for <span className="whitespace-nowrap">K–12</span>
                  </h1>
                  <p className="text-lg sm:text-xl lg:text-2xl text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
                    Mentra sits downstream of the LMS as a learning tool, and upstream of partners
                    as a cognition platform — capturing how students think and making that signal
                    available, safely, to the systems districts already use.
                  </p>
                </div>
                <div className="flex flex-col items-center lg:items-start gap-4">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      size="lg"
                      onClick={openScheduleCall}
                      className="bg-mentra-blue hover:bg-mentra-blue/90 text-white px-8 py-4 rounded-full font-medium text-lg transition-all duration-200 shadow-lg hover:shadow-xl group focus:ring-2 focus:ring-mentra-blue focus:ring-offset-2"
                    >
                      Talk to our integrations team
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      onClick={() => document.getElementById('stack')?.scrollIntoView({ behavior: 'smooth' })}
                      className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 px-8 py-4 rounded-full font-medium text-lg transition-all duration-200 focus:ring-2 focus:ring-mentra-blue focus:ring-offset-2"
                    >
                      See the stack
                    </Button>
                  </div>
                </div>
              </div>
              {/* Right: Sprig pair at the stack */}
              <div className="flex justify-center lg:justify-end">
                <SprigOrb size="lg">
                  <img
                    src="/images/sprig/platform-hero.png"
                    alt="Two Sprigs working together at the Mentra stack"
                    width="400"
                    height="400"
                    className="w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 xl:w-[28rem] xl:h-[28rem] drop-shadow-2xl animate-breathe motion-reduce:animate-none"
                  />
                </SprigOrb>
              </div>
            </div>
          </div>
        </section>

        {/* STACK DIAGRAM */}
        <section id="stack" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  Mentra in the <span className="whitespace-nowrap">K–12</span> ecosystem
                </h2>
                <p className="text-lg text-gray-500">
                  Five layers, with data flowing down. Mentra sits where students do the work,
                  and passes what it learns to the systems below it that a district approves.
                </p>
                <p className="mt-3 text-sm text-gray-400">
                  Logos show examples of the systems in each layer. They are not Mentra partners or
                  endorsements.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="max-w-5xl mx-auto">
              {stackLayers.map((layer, i) => (
                <AnimateOnScroll key={layer.title} delay={i * 60}>
                  <StackLayer
                    layer={layer}
                    index={i}
                    isLast={i === stackLayers.length - 1}
                  />
                </AnimateOnScroll>
              ))}
            </div>

          </div>
        </section>

        {/* WHAT'S INSIDE MENTRA */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  How the machine works
                </h2>
                <p className="text-lg text-gray-500">
                  It starts with how a student works through a problem and ends with insight a
                  teacher, parent or student can act on. In between: rules for what each signal
                  means, a record for each student, and fixed rules for what adults see.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
              {mentraInternals.map((item, i) => (
                <AnimateOnScroll key={item.title} delay={i * 80}>
                  <div className="h-full bg-gray-50 border border-gray-200 rounded-2xl p-6 sm:p-8 hover:border-mentra-blue/40 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* TRADITIONAL VS MENTRA */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  What Mentra measures
                </h2>
                <p className="text-lg text-gray-500">
                  Existing tools measure what a student did — clicks, scores, time-on-task. Mentra
                  measures how a student thinks, across dozens of signal types spanning cognition,
                  metacognition, engagement, and emotion.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="grid md:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
              <AnimateOnScroll>
                <div className="h-full bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <XCircle className="w-5 h-5 text-gray-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                      Traditional tools measure
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {traditionalMetrics.map((m) => (
                      <li key={m} className="flex items-start gap-3 text-gray-600 text-sm sm:text-base">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gray-300 flex-shrink-0" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>

              <AnimateOnScroll delay={100}>
                <div className="h-full bg-white border-2 border-mentra-blue/30 rounded-2xl p-6 sm:p-8 shadow-md relative">
                  <div className="absolute -top-3 left-6 bg-mentra-blue text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Mentra
                  </div>
                  <div className="flex items-center gap-3 mb-5 mt-2">
                    <div className="w-10 h-10 bg-mentra-blue/10 rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-mentra-blue" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">
                      Mentra measures
                    </h3>
                  </div>
                  <ul className="space-y-3">
                    {mentraMetrics.map((m) => (
                      <li key={m} className="flex items-start gap-3 text-gray-700 text-sm sm:text-base">
                        <CheckCircle2 className="mt-1 w-4 h-4 text-mentra-blue flex-shrink-0" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </section>

        {/* PROOF, NOT PROMISES */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  Proof, not promises
                </h2>
                <p className="text-lg text-gray-500">
                  These aren't policy statements. They're behaviors you can check against the running product.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {proofPoints.map((p, i) => (
                <AnimateOnScroll key={p.title} delay={i * 100}>
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-mentra-blue/10 rounded-xl flex items-center justify-center mx-auto">
                      <p.icon className="w-6 h-6 text-mentra-blue" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{p.description}</p>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* LONG-TERM PRIVACY: linked from the "Six Questions" blog post */}
        <section id="long-term-privacy" className="py-24 bg-gray-50 scroll-mt-16" aria-labelledby="long-term-privacy-heading">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <h2 id="long-term-privacy-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  A plan for encryption that ages
                </h2>
                <p className="text-lg text-gray-600">
                  A student's records can stay sensitive for decades. The encryption that protects them may
                  not last that long. Quantum computers are one reason. In late 2026, we also learned that AI had
                  found weaknesses in the mathematics behind some encryption. So we plan for encryption to age.
                  Our first priority is to keep less, and that work isn't finished.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="grid lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {longTermPrivacy.map((card, i) => (
                <AnimateOnScroll key={card.title} delay={i * 100} className="h-full">
                  <div className="h-full bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 space-y-4">
                    <h3 className="text-lg font-bold text-gray-900 text-balance">{card.title}</h3>
                    {card.body && <p className="text-gray-600 text-sm leading-relaxed">{card.body}</p>}
                    {card.today && (
                      <p className="text-gray-600 text-sm leading-relaxed">
                        <strong className="block text-gray-900">Today</strong>
                        {card.today}
                      </p>
                    )}
                    {card.next && (
                      <p className="text-gray-600 text-sm leading-relaxed">
                        <strong className="block text-gray-900">Next</strong>
                        {card.next}
                      </p>
                    )}
                  </div>
                </AnimateOnScroll>
              ))}
            </div>

            <p className="mt-10 text-center text-sm text-gray-600">
              Updated December 8, 2026.{' '}
              <Link
                to="/blog/six-questions-to-ask-anyone-who-wants-your-childs-data"
                className="inline-flex items-center gap-1 font-semibold text-mentra-blue hover:underline"
              >
                Six questions to ask any vendor
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>

        {/* The student film leads into the tabs: one whole session first, then Sprig across the modules */}
        <FilmSection film={films.student} className="bg-white border-t border-gray-100" />

        {/* SPRIG ACROSS MENTRA: the six product tabs, moved here from the homepage */}
        <ProductStory className="bg-gray-50" />

        {/* STANDARDS & INTEGRATIONS */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <AnimateOnScroll>
              <div className="max-w-3xl mx-auto text-center mb-14">
                <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-600 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                  <Shield className="w-4 h-4" />
                  STANDARDS-BASED
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-balance">
                  Built on standards your district already uses
                </h2>
                <p className="text-lg text-gray-500">
                  No proprietary connectors or custom integration work. Mentra uses the same
                  protocols as your SIS, SSO and LMS.
                </p>
              </div>
            </AnimateOnScroll>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 max-w-5xl mx-auto">
              {standards.map((s, i) => (
                <AnimateOnScroll key={s.name} delay={i * 50}>
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 sm:p-6 hover:border-mentra-blue/40 transition-colors">
                    <div className="font-mono text-sm sm:text-base font-bold text-gray-900 mb-1.5">
                      {s.name}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500">{s.description}</div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default Platform;
