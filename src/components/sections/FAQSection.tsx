import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const faqSections = [
  {
    section: 'Getting Started',
    questions: [
      { question: "How do we begin using Mentra?", answer: "Schools start with a dedicated onboarding process — teacher training, curriculum integration, and a deployment plan that fits your calendar. It runs on any modern device with internet access, even on slower connections. Families join through an invite from their school once it's up and running." },
      { question: "Which grades is Mentra for?", answer: "Mentra supports K–12, with safety settings tuned by age, and no student uses Sprig until their school has given consent. We're starting with high school, where take-home work has changed the most, so that's where our pilots focus first." },
      { question: "How long does implementation take, and how are teachers trained?", answer: "Pilot onboarding is designed to take 2–3 weeks, with live sessions, video tutorials and ongoing support for teachers. We're working closely with early partner schools right now — talk to us about a plan that fits your calendar." },
    ],
  },
  {
    section: 'AI & Learning',
    questions: [
      { question: "Is Mentra just an AI chatbot?", answer: "No. Mentra is a learning OS that teachers and schools govern. Asking Sprig a question is one module; students also investigate claims, rank AI-written explanations, write and debug code, practise prompting, connect AI agents into workflows, explore their own questions, journal and set goals. Teachers set how much AI help each assignment allows, down to none, schools choose which modules students use, and districts can switch off all AI at once." },
      { question: "How does Mentra's AI differ from other AI tools?", answer: "Mentra is designed to make itself less necessary. It uses Socratic methods — asking questions, not giving answers — and scaffolding that fades as students grow. The success metric is independence, not engagement." },
      { question: "Is Mentra an AI cheating detector?", answer: "No. Detectors guess whether finished text was machine-written, and they flag students who did their own work. Mentra doesn't judge finished work. It records how work was done inside Mentra: what the student tried, where Sprig helped, and what they did on their own. It sees only what happens in Mentra, not work done elsewhere, and it's built to teach from, not to discipline with." },
      { question: "How is this different from free AI summaries of student chats?", answer: "Free tools can now summarise what students asked an AI about. Mentra's teacher brief is built by fixed rules from the recorded work, not written by a chatbot, and it separates what a student did with help from what they did alone. An answer that mostly repeats what Sprig said isn't counted as independent work. When there isn't enough evidence, it says \"too early to tell\" instead of filling the gap." },
      { question: "Does Mentra prove that a student understands?", answer: "No, and be wary of any tool that says it does. A conversation with Sprig shows what a student did with Sprig there. To see what they can do alone, set an assignment to No AI Help: its results count as unaided work. Whether Mentra improves learning is what a pilot measures, against measures you agree before it starts." },
      { question: "Does the AI decide what happens to my child?", answer: "No. Fixed rules decide the reads teachers and parents see, like whether a child is becoming more independent and who needs a teacher, so the result is auditable and the same every time. Sprig's grade of each tutoring reply is one input to those rules, but it doesn't make the call. Teachers approve, change or dismiss each suggestion on their own list. Your child may also see a related suggestion of their own from Sprig, and that one doesn't wait for the teacher." },
      { question: "What does Mentra do when it isn't sure?", answer: "It says so. When the evidence is thin, it tells you \"not enough evidence yet\" or \"this will fill in as they work\" instead of inventing a score. We've tested this against a brand-new student account with zero history: no defaults and no invented \"progressing\", just an honest \"not enough evidence yet.\"" },
      { question: "What if my child gets stuck or frustrated?", answer: "The AI detects struggle and responds with guided support — not answers. It breaks problems into steps and encourages persistence. And it has hard limits: 20 messages, 10 minutes, then a required reflection." },
      { question: "How do I know my child is actually learning?", answer: "Look for the help fading. Mentra tracks how much support your child needs over time and whether their independent attempts hold up as it steps back. Your child's teacher can share specific moments in your child's own words, and the Learner Passport records the milestones they reach." },
    ],
  },
  {
    section: 'Safety & Privacy',
    questions: [
      { question: "How do you protect student data?", answer: "By how the system is built, not just by policy. No student uses Mentra until their school has given consent, and a parent's refusal or withdrawal always blocks access. Each district's data is kept separate at the database level, and automated checks stop any change that would break those rules before it ships. Data is never sold or used for ads." },
      { question: "What content filters are in place?", answer: "A multi-layer safety pipeline runs on every interaction: input validation, age-appropriate content filtering, output scanning for PII, and a feedback safety filter designed to stop the AI from handing over answers." },
      { question: "Can parents monitor their child's AI conversations?", answer: "Parents see the shape of their child's work and how it's trending, like how often Sprig is coaching and whether they're becoming more independent. They don't see the conversations themselves, which are the child's private learning space. For specific reasons, such as a safety concern, a parent can request an export of their child's AI conversations. Teachers have full visibility with override capability." },
      { question: "What happens if the AI provides incorrect information?", answer: "Districts have a one-click kill switch that disables all AI in under a second. It fails closed — AI stays off until explicitly re-enabled. Teachers can override any individual adaptation immediately." },
    ],
  },
  {
    section: 'Integrations & Architecture',
    questions: [
      { question: "How does Mentra fit with our existing SIS, SSO, and LMS?", answer: "Mentra sits as a layer on top of the systems your district already uses. It rosters from your SIS via OneRoster, single sign-on runs through Clever, ClassLink, Google or Microsoft, and it embeds inside Canvas, Schoology, Google Classroom or Blackboard via LTI 1.3 Advantage, with Deep Linking, NRPS roster sync and AGS grade passback. See the full architecture on our Platform page." },
      { question: "Can third-party tools read Mentra's cognition data?", answer: "Yes, under district control. Mentra exposes a versioned partner API with OAuth 2.0 + PKCE, scoped access (e.g. cognition.read), and per-district governance. Parent platforms, assessment vendors, and research partners can consume cognition metadata only with the permissions your district grants." },
    ],
  },
  {
    section: 'Cost & Value',
    questions: [
      { question: "How does Mentra pricing work?", answer: "Mentra is licensed per student, with volume tiers, plus a platform fee for the school that covers analytics, integrations and administration. Schools start with a pilot at pilot pricing, and we quote it alongside the pilot plan. Families access Mentra free through their school's plan." },
      { question: "What's the return on investment for schools?", answer: "That's what a pilot is for. Before it starts, we agree the measures with you: changes in how independently students reason, teacher-rated usefulness and time saved, family participation, pre and post measures on tasks you choose, and cost per active student. See the pilot plan on our Schools page." },
      { question: "What contract terms are available, and is there need-based pricing?", answer: "We offer month-to-month, 1-year and 3-year agreements, with discounts for longer commitments, designed around school budgeting cycles: pilot pricing in year one, full rollout in year two, expansion in year three. Qualifying institutions can also access adjusted pricing — contact our team to discuss." },
    ],
  },
];

// Shown by default: the questions a buyer most often needs answered before a call. The rest open with "See all
// questions". Match on the exact question text above.
const featuredQuestions = [
  'How do we begin using Mentra?',
  'Is Mentra an AI cheating detector?',
  'How do you protect student data?',
  'How does Mentra pricing work?',
  "What does Mentra do when it isn't sure?",
  'How does Mentra fit with our existing SIS, SSO, and LMS?',
];

const allQuestions = faqSections.flatMap((s) => s.questions);
const featured = featuredQuestions
  .map((q) => allQuestions.find((faq) => faq.question === q))
  .filter((faq): faq is (typeof allQuestions)[number] => Boolean(faq));
const totalQuestions = allQuestions.length;

const itemClass = 'bg-white rounded-xl border border-gray-100';
const triggerClass =
  'text-sm font-medium px-5 py-4 text-left text-gray-900 hover:bg-gray-100 rounded-t-xl focus:outline-none focus:ring-2 focus:ring-mentra-blue flex justify-between items-center';
const contentClass = 'px-5 pb-4 text-gray-500 text-sm';

const FAQSection = () => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  // A link straight to one FAQ group (e.g. /#faq-safety-privacy) opens the full list
  const [showAll, setShowAll] = useState(
    () => typeof window !== 'undefined' && window.location.hash.startsWith('#faq-'),
  );

  useEffect(() => {
    if (!showAll) return;
    const observers: IntersectionObserver[] = [];

    sectionRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveIdx(i);
        },
        { threshold: 0, rootMargin: '-20% 0px -60% 0px' },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [showAll]);

  const toggle = (
    <div className="mt-10 text-center">
      <button
        type="button"
        onClick={() => {
          // Collapsing removes most of the section, so bring its heading back into view
          if (showAll) document.getElementById('faq')?.scrollIntoView({ block: 'start' });
          setShowAll(!showAll);
        }}
        aria-expanded={showAll}
        aria-controls="faq-list"
        className="inline-flex items-center gap-2 rounded-full border border-mentra-blue/30 bg-white px-5 py-2.5 text-sm font-semibold text-mentra-blue transition-colors hover:bg-mentra-blue/5 focus:outline-none focus:ring-2 focus:ring-mentra-blue focus:ring-offset-2"
      >
        {showAll ? 'Show fewer questions' : `See all ${totalQuestions} questions`}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${showAll ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
    </div>
  );

  return (
    <section id="faq" className="py-24 bg-gray-50 scroll-mt-20" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4">
        <h2 id="faq-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-16 text-center">
          Frequently asked questions
        </h2>

        {!showAll ? (
          <div id="faq-list" className="max-w-3xl mx-auto">
            <AnimateOnScroll>
              <Accordion type="single" collapsible className="w-full space-y-1.5">
                {featured.map((faq) => (
                  <AccordionItem key={faq.question} value={`faq-featured-${slugify(faq.question)}`} className={itemClass}>
                    <AccordionTrigger className={triggerClass}>
                      <span>{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className={contentClass}>{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </AnimateOnScroll>
            {toggle}
          </div>
        ) : (
        <div id="faq-list" className="lg:grid lg:grid-cols-[12rem_1fr] lg:gap-12 max-w-5xl mx-auto">
          {/* Sticky section nav — desktop only; mobile relies on accordion */}
          <nav className="hidden lg:block sticky top-24 self-start" aria-label="FAQ sections">
            <ul className="space-y-1 border-l border-gray-200">
              {faqSections.map((section, i) => {
                const slug = slugify(section.section);
                const isActive = activeIdx === i;
                return (
                  <li key={section.section}>
                    <a
                      href={`#faq-${slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        sectionRefs.current[i]?.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }}
                      className={`block -ml-px pl-4 py-1.5 text-sm font-medium border-l-2 transition-colors duration-200 ${
                        isActive
                          ? 'text-mentra-blue border-mentra-blue'
                          : 'text-gray-500 hover:text-gray-900 border-transparent'
                      }`}
                    >
                      {section.section}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Accordion content */}
          <div className="space-y-10 max-w-3xl mx-auto w-full lg:mx-0 lg:max-w-none">
            {faqSections.map((section, i) => {
              const slug = slugify(section.section);
              return (
                <AnimateOnScroll key={section.section}>
                  <div
                    id={`faq-${slug}`}
                    ref={(el) => {
                      sectionRefs.current[i] = el;
                    }}
                    className="scroll-mt-24"
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-4">
                      {section.section}
                    </h3>
                    <Accordion type="single" collapsible className="w-full space-y-1.5">
                      {section.questions.map((faq, idx) => (
                        <AccordionItem key={idx} value={`faq-${section.section}-${idx}`} className={itemClass}>
                          <AccordionTrigger className={triggerClass}>
                            <span>{faq.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className={contentClass}>
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                </AnimateOnScroll>
              );
            })}
            {toggle}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};

export default FAQSection;
