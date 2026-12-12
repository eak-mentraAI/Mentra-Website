import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import BrandGradient from '@/components/ui/BrandGradient';
import { FilmCard } from '@/components/ui/FilmDialogButton';
import { moduleFilms, type ModuleFilm } from '@/data/films';

// "Is Mentra just an AI chatbot?", answered with the student modules under Edward's framing (2026-12-09): work is
// changing, but what it takes to be a great human doesn't. Modules are grouped by the kind of skill each one grows,
// as approved at gate 1 of its module film (mentra-demo-recordings/modules-2026-12, 2026-12-10): sharpened for a
// changing world (Context Coding G1-1, Prompt Engineering D1, Workflow Builder) or durable (Investigations, Signal &
// Noise, Free Explore F1, Journaling, My Goals G1-1). Prompt Engineering is a foundation, never a lifelong skill.
// Ask Sprig has no kind of its own: it is the way in, shown in the film above. Left out: Units (behind
// VITE_ENABLE_CURRICULUM_UI), Assignments (the teacher's task hub) and the Demonstrate group.
// Each line must trace to the module's code or a real capture: Investigations, Signal & Noise, Free Explore, Coding
// and Prompt Engineering match the real screens captured for those modules (ProductStory); Journaling to JournalInsightAgent and
// the Strengths Radar / next step in JournalingV3.tsx; My Goals to GoalCoachingAgent (SMART check, refinements,
// check-ins); Workflow Builder to its Canvas mode (AgentWorkbench.tsx, WorkflowEvaluationPanel.tsx). Don't describe
// Orchestration mode, Orcha building flows, or per-student workflow scores for teachers: as of 2026-12-09 those are
// placeholders or unmounted.
// Each module is a card with its film's poster, in one row that scrolls sideways, so all eight films show without
// making the page longer. The card plays the film in a dialog. The card shows what the student does; what Sprig does
// (`sprig`) is what the film shows, kept here so the two stay in step.
type Module = { name: string; does: string; sprig: string; film: ModuleFilm };
type Group = { title: string; short: string; blurb: string; modules: Module[] };

const groups: Group[] = [
  {
    title: 'Sharpened for a changing world',
    short: 'Changing world',
    blurb: 'New skills for working alongside AI',
    modules: [
      {
        name: 'Workflow Builder',
        film: moduleFilms.workflowBuilder,
        does: 'Connect AI agents into a flow toward a goal you set, then run it.',
        sprig: 'Checks the flow against the goal, then names what worked and what to try next.',
      },
      {
        name: 'Context Coding',
        film: moduleFilms.contextCoding,
        does: 'Write and debug real programs.',
        sprig: 'Asks what the code is really doing instead of handing over a fix.',
      },
      {
        name: 'Prompt Engineering',
        film: moduleFilms.promptEngineering,
        does: 'Write prompts for an AI and see what comes back. A foundation, like addition on the way to calculus.',
        sprig: 'Scores the craft and names one thing to fix.',
      },
    ],
  },
  {
    title: 'Durable',
    short: 'Durable',
    blurb: 'What matters whatever technology comes next',
    modules: [
      {
        name: 'Investigations',
        film: moduleFilms.investigations,
        does: 'Test a claim by asking why, one level deeper each time, and map cause and effect.',
        sprig: 'Points at the vaguest step and asks what has to happen first.',
      },
      {
        name: 'Signal & Noise',
        film: moduleFilms.signalNoise,
        does: 'Rank AI-written explanations and say how sure you are.',
        sprig: 'Coaches how the student judged, not which one they picked.',
      },
      {
        name: 'Free Explore',
        film: moduleFilms.freeExplore,
        does: 'Follow a question of your own wherever it leads.',
        sprig: 'Explains, then offers a way to test the idea for yourself.',
      },
      {
        name: 'Journaling',
        film: moduleFilms.journaling,
        does: 'Write about what you’re learning and how it’s going.',
        sprig: 'Reflects back the strengths the entry shows, and one next step.',
      },
      {
        name: 'My Goals',
        film: moduleFilms.myGoals,
        does: 'Set goals and check in on them.',
        sprig: 'Checks each goal is specific and measurable, and suggests how to sharpen it.',
      },
    ],
  },
];

const cards = groups.flatMap((g) => g.modules.map((m) => ({ ...m, kind: g.short })));

const FilmRow = () => {
  const row = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = row.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  const arrow =
    'hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-sm hover:border-mentra-blue/40 hover:text-mentra-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue';
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600">
          Each module in two minutes: <span className="font-medium text-gray-900">{groups[0].title.toLowerCase()}</span>,
          then <span className="font-medium text-gray-900">{groups[1].title.toLowerCase()}</span>.
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" className={arrow} onClick={() => scroll(-1)} aria-label="Previous films">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" className={arrow} onClick={() => scroll(1)} aria-label="More films">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <ul
        ref={row}
        aria-label="Module films"
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-3 [scrollbar-width:thin]"
      >
        {cards.map((m) => (
          <li key={m.name} className="w-[78%] shrink-0 snap-start sm:w-[20rem]">
            <FilmCard film={m.film} eyebrow={m.kind} name={m.name} line={m.does} />
          </li>
        ))}
      </ul>
    </div>
  );
};

const ModulesSection = () => (
  <section id="modules" className="py-16 sm:py-20 bg-white scroll-mt-20" aria-labelledby="modules-heading">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        <AnimateOnScroll>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mentra-blue">Is Mentra just an AI chatbot?</p>
            <h2 id="modules-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              Work is changing. <BrandGradient>What it takes to be a great human</BrandGradient> doesn&rsquo;t.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              So Mentra is more than a chatbot: it&rsquo;s a learning OS your teachers run. Asking Sprig a question is
              one way in. Other modules sharpen skills for a world of work that AI is changing, and grow the durable
              ones that matter whatever comes next. In every one, Sprig hands the thinking back to the student.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <FilmRow />
        </AnimateOnScroll>
      </div>
    </div>
  </section>
);

export default ModulesSection;
