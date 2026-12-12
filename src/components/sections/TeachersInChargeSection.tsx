import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import HelpLevelDemo from '@/components/sections/HelpLevelDemo';
import { SHOWCASE_DISCLOSURE } from '@/data/productScreens';
import FilmDialogButton from '@/components/ui/FilmDialogButton';
import { moduleFilms } from '@/data/films';

// The homepage's one section on control and evidence. It merges three earlier sections: the help-level slider
// (HelpLevelDemo), what the teacher sees (the Independence Report, from TeacherEvidenceSection) and who controls the
// AI (the governance cards from ModulesSection). The recommendation card and the full evidence views live on
// /teachers. Claims trace to app code:
// - help levels: AdvancedSettingsCard.tsx; schools choose modules: useStudentNavItems.ts FEATURE_MAP; district kill
//   switch: FAQ, "What happens if the AI provides incorrect information?"
// - report labels: independence_evidence.py; "not enough data yet": help_intensity_rollup.py
// - recommendations say when they may be wrong, and the teacher approves, modifies or dismisses: RecommendationCard.tsx
// - help steps back after real unaided success: CoachingPolicy / scaffold_calibration.py
// The Assignments film shows the teacher's per-assignment help setting, so it plays from the Teachers card.
const governance = [
  { who: 'Teachers', control: 'Set how much AI help each assignment allows, down to none.', film: moduleFilms.assignments },
  { who: 'Schools', control: 'Choose which modules their students can use.' },
  { who: 'Districts', control: 'Can switch off all AI at once, and it stays off until they turn it back on.' },
];

const report = {
  src: '/images/product/teacher-independence-rows.webp',
  width: 1010,
  height: 330,
  alt: "The Independence Report: Leo is marked Leaning on support, with independent first attempts falling and moderate confidence; Jordan is marked Not enough data yet, with a link to see recent turns.",
};

// Illustrative only: Sprig's help shrinking as a student shows the skill, then returning when they struggle.
const helpBars = [100, 78, 56, 36, 20, 48];

const TeachersInChargeSection = () => (
  <section id="teachers-in-charge" className="py-16 sm:py-20 bg-gray-50 scroll-mt-20" aria-labelledby="teachers-heading">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        <AnimateOnScroll>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mentra-blue">Teachers stay in charge</p>
            <h2 id="teachers-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              You decide how much help Sprig gives, and see what students did with it
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Slide the help level for an assignment and watch how Sprig answers Jordan&rsquo;s guess, and what the
              teacher&rsquo;s report records.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <HelpLevelDemo />
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ul className="grid gap-3 sm:grid-cols-3" aria-label="Who controls the AI">
            {governance.map((g) => (
              <li key={g.who} className="rounded-2xl border border-gray-200 bg-white px-5 py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-gray-900">{g.who}</p>
                  {'film' in g && g.film && <FilmDialogButton film={g.film} />}
                </div>
                <p className="mt-1 text-[15px] leading-snug text-gray-700">{g.control}</p>
              </li>
            ))}
          </ul>
        </AnimateOnScroll>

        {/* What the teacher sees: the report large enough to read. Phones scroll it sideways rather than shrinking it. */}
        <AnimateOnScroll>
          <figure className="m-0 space-y-3">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-bold text-gray-900">See the student&rsquo;s working, not just the answer</h3>
              <span className="text-xs text-gray-500 sm:hidden" aria-hidden="true">Swipe to read the row &rarr;</span>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <img
                src={report.src}
                alt={report.alt}
                width={report.width}
                height={report.height}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full min-w-[40rem] max-w-none"
              />
            </div>
            <figcaption className="max-w-3xl text-base leading-relaxed text-gray-700">
              The Independence Report labels each answer by how it was reached: on their own, with help, or repeating
              what Sprig said. Until there&rsquo;s enough unaided work to read, it says so instead of guessing.
              It&rsquo;s a record to teach from, not a verdict on a student.
            </figcaption>
          </figure>
        </AnimateOnScroll>

        {/* Help steps back over weeks */}
        <AnimateOnScroll>
          <div className="grid gap-6 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-10">
            <div>
              <div className="flex items-end gap-4" aria-hidden="true">
                <div className="flex h-24 flex-1 items-end gap-1.5 border-b border-gray-200">
                  {helpBars.map((h, i) => (
                    <span
                      key={i}
                      className={i === helpBars.length - 1 ? 'flex-1 rounded-t-md border-2 border-dashed border-mentra-blue/50' : 'flex-1 rounded-t-md bg-mentra-blue'}
                      style={{ height: `${h}%`, opacity: i === helpBars.length - 1 ? 1 : 1 - i * 0.15 }}
                    />
                  ))}
                </div>
                <img
                  src="/images/sprig/flywheel-05-independence-192.webp"
                  alt=""
                  width={192}
                  height={192}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 shrink-0 object-contain"
                />
              </div>
              <p className="mt-2 text-xs text-gray-500" aria-hidden="true">Sprig&rsquo;s help, assignment by assignment (illustrative)</p>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-gray-900 text-balance">Over weeks, the help steps back</h3>
              <p className="text-base text-gray-700 leading-relaxed">
                Once a student shows a skill on their own, Sprig asks a harder open question instead of offering
                another hint. If they start to struggle again, the support comes back. When Mentra suggests a next
                step, it says when it may be wrong, and the teacher decides what to do with it.
              </p>
              <Link
                to="/teachers"
                className="inline-flex items-center gap-2 font-semibold text-mentra-blue hover:underline underline-offset-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-mentra-blue rounded"
              >
                See what teachers see
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </AnimateOnScroll>

        <p className="text-xs text-gray-500 leading-relaxed max-w-3xl">{SHOWCASE_DISCLOSURE}</p>
      </div>
    </div>
  </section>
);

export default TeachersInChargeSection;
