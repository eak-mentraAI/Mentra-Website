import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';

// The student modules, named and grouped as the app's own sidebar does (Mentra App repo:
// src/components/student/sidebarNavItems.ts and studentNavGroups.ts, the SPEC-403 Learn / Practice / Reflect loop).
// Schools turn modules on or off per institution (src/hooks/useStudentNavItems.ts, FEATURE_MAP), hence "a school
// chooses". Left out: Units (behind VITE_ENABLE_CURRICULUM_UI), Assignments (the teacher's task hub, covered by
// HelpLevelDemo) and the Demonstrate group. Each line must trace to the module's code or a real capture:
// Ask Sprig, Investigations, Signal & Noise, Free Explore, Coding and Prompt Engineering match the real screens in
// ProductStory (/platform); Journaling to JournalInsightAgent and the Strengths Radar / next step in JournalingV3.tsx;
// My Goals to GoalCoachingAgent (SMART check, refinements, check-ins); Workflow Builder to its Canvas mode
// (AgentWorkbench.tsx, WorkbenchHeader.tsx: "tell Sprig what you're building so it can check your flow against your
// goal"; WorkflowEvaluationPanel.tsx: "What you did well" / "Try next time"). Don't describe Orchestration mode, Orcha
// building flows, or per-student workflow scores for teachers: as of 2026-12-09 those are placeholders or unmounted.
type Module = { name: string; does: string; sprig: string };
type Group = { title: string; blurb: string; modules: Module[] };

const groups: Group[] = [
  {
    title: 'Learn',
    blurb: 'Building understanding',
    modules: [
      {
        name: 'Ask Sprig',
        does: 'Ask about anything, from homework to a passing question.',
        sprig: 'Asks what the student thinks first, then gives hints, not the answer.',
      },
      {
        name: 'Investigations',
        does: 'Test a claim by asking why, one level deeper each time, and map cause and effect.',
        sprig: 'Points at the vaguest step and asks what has to happen first.',
      },
      {
        name: 'Signal & Noise',
        does: 'Rank AI-written explanations and say how sure you are.',
        sprig: 'Coaches how the student judged, not which one they picked.',
      },
      {
        name: 'Free Explore',
        does: 'Follow a question wherever it leads.',
        sprig: 'Explains, then offers a way to test the idea for yourself.',
      },
    ],
  },
  {
    title: 'Practice',
    blurb: 'Working with AI, not leaning on it',
    modules: [
      {
        name: 'Context Coding',
        does: 'Write and debug real programs.',
        sprig: 'Asks what the code is really doing instead of handing over a fix.',
      },
      {
        name: 'Prompt Engineering',
        does: 'Write prompts for an AI and see what comes back.',
        sprig: 'Scores the craft and names one thing to fix.',
      },
      {
        name: 'Workflow Builder',
        does: 'Connect AI agents into a flow toward a goal you set, then run it.',
        sprig: 'Checks the flow against the goal, then names what worked and what to try next.',
      },
    ],
  },
  {
    title: 'Reflect',
    blurb: 'Knowing how you learn',
    modules: [
      {
        name: 'Journaling',
        does: 'Write about what you’re learning and how it’s going.',
        sprig: 'Reflects back the strengths the entry shows, and one next step.',
      },
      {
        name: 'My Goals',
        does: 'Set goals and check in on them.',
        sprig: 'Checks each goal is specific and measurable, and suggests how to sharpen it.',
      },
    ],
  },
];

// "Governed, teacher-controlled": only controls the site already claims elsewhere. Per-assignment AI help down to
// No AI Help (HelpLevelDemo, StudyModeComparison: AdvancedSettingsCard.tsx), per-school modules (FEATURE_MAP above),
// and the district kill switch (FAQ, "What happens if the AI provides incorrect information?").
const governance = [
  { who: 'Teachers', control: 'Set how much AI help each assignment allows, down to none.' },
  { who: 'Schools', control: 'Choose which modules their students can use.' },
  { who: 'Districts', control: 'Can switch off all AI at once, and it stays off until they turn it back on.' },
];

const ModulesSection = () => (
  <section id="modules" className="py-16 sm:py-20 bg-gray-50 scroll-mt-20" aria-labelledby="modules-heading">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        <AnimateOnScroll>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mentra-blue">Is Mentra just an AI chatbot?</p>
            <h2 id="modules-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              No. It&rsquo;s a learning OS your teachers run.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Asking Sprig a question is one way in. Students also investigate claims, write code, direct AI, and
              reflect on how they learn, each in a module built around its own learning loop. In every one, Sprig
              hands the thinking back to the student.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ul className="grid gap-3 sm:grid-cols-3" aria-label="Who controls the AI">
            {governance.map((g) => (
              <li key={g.who} className="rounded-2xl border border-gray-200 bg-white px-5 py-4">
                <p className="text-sm font-semibold text-gray-900">{g.who}</p>
                <p className="mt-1 text-[15px] leading-snug text-gray-700">{g.control}</p>
              </li>
            ))}
          </ul>
        </AnimateOnScroll>

        <div className="grid gap-6 lg:grid-cols-3">
          {groups.map((group, gi) => (
            <AnimateOnScroll key={group.title} delay={gi * 80} className="flex">
              <div className="flex w-full flex-col rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
                <h3 className="text-xl font-bold text-gray-900">{group.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{group.blurb}</p>
                <ul className="mt-5 divide-y divide-gray-100">
                  {group.modules.map((m) => (
                    <li key={m.name} className="py-4 first:pt-0 last:pb-0">
                      <p className="font-semibold text-gray-900">{m.name}</p>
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
