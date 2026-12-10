import React from 'react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import BrandGradient from '@/components/ui/BrandGradient';
import ScreenTabs, { type ScreenTab } from '@/components/ui/ScreenTabs';
import type { Screen } from '@/data/productScreens';

// Workflow Builder, shown on one real run: attempt 25 of the 2026-12-10 capture on the showcase tenant
// (Mentra-App-marketing/carousel/2026-12-09-workflow-builder/frames-2026-12-10, agent-workbench-service-af773ee1a,
// frontend-cd6fb882c). Every agent and Sprig line on these screens is live, unedited output, checked line by line and
// validated by the SPEC-859 judge. Jordan is simulated: the goal, agent inputs, answer and revision were written for
// the demo after reading the live output. The scores in the review (Overall and per-dimension) are cropped out on
// purpose; the crop starts at Goal Alignment. Every sentence below must stay true of these screens.
//
// Framing is Edward's (2026-12-09): work is changing, but what it takes to be a great human doesn't. Workflow Builder
// helps students adapt to the new world of work; Signal & Noise builds systems thinking; Journaling builds healthy
// emotional balance.

const shot = (file: string, width: number, height: number, alt: string): Screen => ({
  src: `/images/product/${file}.webp`,
  width,
  height,
  alt,
  label: 'Student · Workflow Builder',
});

const steps: ScreenTab[] = [
  {
    eyebrow: 'Build',
    title: 'Jordan connects two agents',
    text: 'The class garden needs feeding: compost or store-bought fertilizer? Jordan wires Fact Finder into Compare Bot and runs the flow.',
    screen: shot(
      'workflow-builder-flow',
      1400,
      762,
      'Workflow Builder canvas for the project "Class garden: compost or fertilizer?", with a Fact Finder agent connected to a Compare Bot agent.',
    ),
  },
  {
    eyebrow: 'Research',
    title: 'Fact Finder gathers facts',
    text: 'Five facts about feeding tomato plants, each linked to the page it came from, with a reminder to check important facts with a trusted source.',
    screen: shot(
      'workflow-builder-fact-finder',
      1400,
      1109,
      'Fact Finder results: five facts about compost and tomato plants, each with a linked source.',
    ),
  },
  {
    eyebrow: 'Compare',
    title: 'Compare Bot lays out the trade-offs',
    text: 'It sets compost against store-bought fertilizer, for and against, and doesn’t pick a winner. Under “You decide”, it hands the choice back.',
    screen: shot(
      'workflow-builder-compare-bot',
      1400,
      1127,
      'Compare Bot results: what is being compared, then the pros and cons of compost and of store-bought fertilizer.',
    ),
  },
  {
    eyebrow: 'Decide',
    title: 'Then it’s Jordan’s turn',
    text: 'Jordan writes what the class should do, and why. Sprig asks two questions that quote Jordan’s reason and Compare Bot’s warning back, without saying which choice is right.',
    screen: shot(
      'workflow-builder-your-turn',
      1400,
      550,
      'Your turn: Jordan’s answer choosing compost, and two questions from Sprig that quote Jordan’s words and Compare Bot’s.',
    ),
  },
  {
    eyebrow: 'Revise',
    title: 'Jordan rethinks it, once',
    text: 'Jordan keeps compost, says it’s mostly to help the plants grow, and adds a plan for the weakness Compare Bot flagged: check the leaves every week.',
    screen: shot(
      'workflow-builder-revision',
      1400,
      598,
      'Jordan’s revised answer, which adds a plan to check the leaves every week because compost’s nutrient amounts vary.',
    ),
  },
  {
    eyebrow: 'Review',
    title: 'Sprig reviews the thinking',
    text: 'It names what Jordan used from each agent and what changed in the revision. Then what worked, and what to try next: check the sources, and carry useful details through the handoff.',
    screen: shot(
      'workflow-builder-review',
      1400,
      1047,
      'Sprig’s review: goals met, what Jordan used from each agent, what changed in the revision, what Jordan did well and what to try next time.',
    ),
  },
];

const WorkflowBuilderSection = () => (
  <section id="workflow-builder" className="py-16 sm:py-20 bg-white scroll-mt-20" aria-labelledby="workflow-builder-heading">
    <div className="container mx-auto px-4">
      <div className="max-w-6xl mx-auto space-y-10">
        <AnimateOnScroll>
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-mentra-blue">Ready for what&rsquo;s next</p>
            <h2 id="workflow-builder-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              Work is changing. <BrandGradient>What it takes to be a great human</BrandGradient> doesn&rsquo;t.
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              That&rsquo;s why Mentra has modules like Workflow Builder, to help students adapt to a new world of work,
              and others like Signal &amp; Noise for systems thinking and Journaling for healthy emotional balance.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Here&rsquo;s Workflow Builder teaching a new skill for the modern workplace: agent orchestration.
            </p>
          </div>
        </AnimateOnScroll>

        <AnimateOnScroll>
          <ScreenTabs tabs={steps} label="Workflow Builder, step by step" signals="none" />
        </AnimateOnScroll>

        <p className="text-xs text-gray-500 leading-relaxed max-w-3xl">
          Jordan is a simulated student. Jordan&rsquo;s goal, prompts, answer and revision were written for this demo after
          reading the live output. Every agent and Sprig line shown is real, unedited output from the app.
        </p>
      </div>
    </div>
  </section>
);

export default WorkflowBuilderSection;
