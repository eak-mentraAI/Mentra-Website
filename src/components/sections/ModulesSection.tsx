import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import BrandGradient from '@/components/ui/BrandGradient';
import WorkflowBuilderSection from '@/components/sections/WorkflowBuilderSection';
import FilmDialogButton from '@/components/ui/FilmDialogButton';
import { moduleFilms, type ModuleFilm } from '@/data/films';

// "Is Mentra just an AI chatbot?", answered with the student modules under Edward's framing (2026-12-09): work is
// changing, but what it takes to be a great human doesn't. Modules are grouped by the kind of skill each one grows,
// as approved at gate 1 of its module film (mentra-demo-recordings/modules-2026-12, 2026-12-10): sharpened for a
// changing world (Context Coding G1-1, Prompt Engineering D1, Workflow Builder) or durable (Investigations, Signal &
// Noise, Free Explore F1, Journaling, My Goals G1-1). Prompt Engineering is a foundation, never a lifelong skill.
// Ask Sprig has no kind of its own: it is the way in, shown in the film above. Left out: Units (behind
// VITE_ENABLE_CURRICULUM_UI), Assignments (the teacher's task hub) and the Demonstrate group.
// Each line must trace to the module's code or a real capture: Investigations, Signal & Noise, Free Explore, Coding
// and Prompt Engineering match the real screens in ProductStory (/platform); Journaling to JournalInsightAgent and
// the Strengths Radar / next step in JournalingV3.tsx; My Goals to GoalCoachingAgent (SMART check, refinements,
// check-ins); Workflow Builder to its Canvas mode (AgentWorkbench.tsx, WorkflowEvaluationPanel.tsx). Don't describe
// Orchestration mode, Orcha building flows, or per-student workflow scores for teachers: as of 2026-12-09 those are
// placeholders or unmounted.
// Each module's film plays in a dialog from a button on the module's name line, so the films add no length.
type Module = { name: string; does: string; sprig: string; film: ModuleFilm };
type Group = { title: string; blurb: string; modules: Module[] };

const groups: Group[] = [
  {
    title: 'Sharpened for a changing world',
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

        <div className="grid gap-6 lg:grid-cols-2">
          {groups.map((group, gi) => (
            <AnimateOnScroll key={group.title} delay={gi * 80} className="flex">
              <div className="flex w-full flex-col rounded-2xl border border-gray-200 bg-gray-50 p-6 sm:p-7">
                <h3 className="text-xl font-bold text-gray-900">{group.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{group.blurb}</p>
                <ul className="mt-5 divide-y divide-gray-200">
                  {group.modules.map((m) => (
                    <li key={m.name} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-semibold text-gray-900">{m.name}</p>
                        <FilmDialogButton film={m.film} />
                      </div>
                      <p className="mt-1 text-[15px] leading-snug text-gray-700">{m.does}</p>
                      <p className="mt-1.5 text-[15px] leading-snug text-gray-500">
                        <span className="font-medium text-mentra-blue">Sprig:</span> {m.sprig}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <AnimateOnScroll>
          <WorkflowBuilderSection />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <Link
            to="/platform#see-it-in-action"
            className="inline-flex items-center gap-2 font-semibold text-mentra-blue hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue rounded"
          >
            See real screens from six modules
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </AnimateOnScroll>
      </div>
    </div>
  </section>
);

export default ModulesSection;
