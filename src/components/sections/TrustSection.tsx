import React from 'react';
import AnimateOnScroll from '@/components/ui/AnimateOnScroll';
import BrandGradient from '@/components/ui/BrandGradient';
import ProductScreen from '@/components/ui/ProductScreen';
import { screens } from '@/data/productScreens';

interface Commitment {
  title: string;
  text: string;
}

const thinkingFirst: Commitment = {
  title: 'Thinking comes first',
  text: 'Sprig is designed to ask how a student is thinking before it helps, and to hand the next step back to them rather than do the work.',
};

const parentsControl: Commitment = {
  title: 'Parents can always say no',
  text: "The school gives consent for Mentra and keeps each parent's consent itself. In Mentra, parents see what it may do for their child, purpose by purpose, and can refuse or withdraw at any time; a refusal always wins. Parents can also request deletion, or, for specific reasons such as safety, request an export of their child's AI conversations.",
};

const teachersInCharge: Commitment = {
  title: 'Teachers stay in charge',
  text: 'Teachers set how much Sprig helps on each assignment, and approve, modify or dismiss each suggestion on their own list. A student may already see a related suggestion of their own, which doesn’t wait for the teacher. An administrator can switch all AI off.',
};

// The homepage's rows. The page has already said that Sprig hands the thinking back, that teachers set the help
// and districts can switch AI off, and that Mentra says "not yet"; here it says only what it hasn't: how student
// data is handled. Both rows restate the FAQ ("How do you protect student data?", "Can parents monitor their
// child's AI conversations?"); change them together.
const dataNeverSold: Commitment = {
  title: 'Student data is never sold or used for ads',
  text: "Each district's data is kept separate at the database level, and automated checks stop any change that would break those rules before it ships.",
};

const conversationsStayTheChilds: Commitment = {
  title: "A child's conversations with Sprig aren't shared with parents",
  text: "Parents see the shape of their child's work and how it's trending, like how often Sprig is coaching and whether they're becoming more independent. The conversations themselves are the child's learning space; a parent can request an export only for specific reasons, such as a safety concern.",
};

const notYet: Commitment = {
  title: "We don't pretend to know more than we do",
  text: 'When there isn\'t enough evidence, Mentra says "not yet" instead of inventing a conclusion about a child.',
};

interface TrustSectionProps {
  className?: string;
  /**
   * Show the parent consent screen with the "Parents hold the controls" point (default, homepage). Pass false for a
   * compact, text-only version with the Sprig illustration, where the page already shows enough product.
   */
  showScreen?: boolean;
  /** The homepage shows only the data rows, since its earlier sections already make the other points */
  dataRowsOnly?: boolean;
}

const CommitmentRows = ({ items }: { items: Commitment[] }) => (
  <ul className="divide-y divide-gray-200 border-y border-gray-200">
    {items.map((c, i) => (
      <li key={c.title}>
        <AnimateOnScroll delay={i * 60}>
          <div className="py-6">
            <h3 className="text-lg font-bold text-gray-900 mb-1">{c.title}</h3>
            <p className="text-base text-gray-700 leading-relaxed">{c.text}</p>
          </div>
        </AnimateOnScroll>
      </li>
    ))}
  </ul>
);

// Same heading-left, rows-right layout as How it works and the pilot section. Used on the homepage and the
// audience pages.
const TrustSection = ({ className = 'bg-gray-50', showScreen = true, dataRowsOnly = false }: TrustSectionProps) => (
  <section id="trust" className={`py-16 sm:py-20 ${className}`} aria-labelledby="trust-heading">
    <div className="container mx-auto px-4">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 max-w-6xl mx-auto">
        <AnimateOnScroll>
          <div className="lg:sticky lg:top-28 space-y-8">
            <h2 id="trust-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 text-balance">
              For growing minds, and <BrandGradient>the adults who protect them</BrandGradient>.
            </h2>
            {!showScreen && (
              <img
                src="/images/sprig/trust-shelter-480.webp"
                alt=""
                aria-hidden="true"
                width={240}
                height={240}
                loading="lazy"
                decoding="async"
                className="hidden sm:block w-52 h-52 lg:w-60 lg:h-60 object-contain"
              />
            )}
          </div>
        </AnimateOnScroll>

        <CommitmentRows
          items={
            dataRowsOnly
              ? [dataNeverSold, conversationsStayTheChilds]
              : showScreen
                ? [thinkingFirst, teachersInCharge, notYet]
                : [thinkingFirst, parentsControl, teachersInCharge, notYet]
          }
        />
      </div>

      {showScreen && (
        // The parent point sits beside the real screen it describes, so the screen stays legible without dominating the page
        <div className="max-w-6xl mx-auto mt-12 lg:mt-16">
          <AnimateOnScroll>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{parentsControl.title}</h3>
              <p className="text-base text-gray-700 leading-relaxed">
                The school gives consent for Mentra and keeps each parent&rsquo;s consent itself. In Mentra, parents
                see what it may do for their child, purpose by purpose, and can refuse or withdraw at any time; a
                refusal always wins.
                Parents can also request deletion or, for specific reasons such as safety, an export of their
                child&rsquo;s AI conversations.
              </p>
            </div>
            <ProductScreen
              screen={screens.parentConsent}
              caption="A parent's Consent & Privacy page in Mentra, shown on a fictional showcase family."
            />
            </div>
          </AnimateOnScroll>
        </div>
      )}
    </div>
  </section>
);

export default TrustSection;
