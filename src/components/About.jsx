import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Compass } from 'lucide-react';
import { aboutContent, personalInfo } from '../data/portfolio';

function highlightEditorialKeywords(text) {
  const keywords = [
    'Data Analytics',
    'Database Management',
    'Full Stack Development',
    'Generative AI',
    'SQL',
    'Python',
    'Microsoft Excel',
    'relational database design',
    'exploratory data analysis',
  ];
  const regex = new RegExp(`(${keywords.join('|')})`, 'g');
  return text.split(regex).map((part, idx) => {
    if (keywords.includes(part)) {
      return (
        <span key={idx} className="font-semibold text-[#252A30] underline decoration-[#647D91]/50 underline-offset-4">
          {part}
        </span>
      );
    }
    return part;
  });
}

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="light-divider mb-14" aria-hidden="true" />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Moderate Heading + Subtle Numbering + Statement */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#647D91]">
                {aboutContent.sectionNumber} /
              </span>
              <h2 className="type-section-heading font-display font-bold tracking-tight text-[#252A30]">
                {aboutContent.heading}
              </h2>
            </div>

            <blockquote className="mt-6 border-l-2 border-[#647D91] pl-5">
              <p className="type-subheading font-display font-medium text-[#252A30]">
                {aboutContent.statement}
              </p>
            </blockquote>
          </motion.div>

          {/* Right Column: Description, Horizontal Strip & Simple Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="type-body space-y-5 text-[#626B75]">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{highlightEditorialKeywords(paragraph)}</p>
              ))}
            </div>

            {/* Open Horizontal Info Strip */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#DCE2E8] py-7 sm:grid-cols-3 sm:gap-0">
              {aboutContent.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`${
                    idx > 0 ? 'sm:border-l sm:border-[#DCE2E8] sm:pl-7' : ''
                  } ${idx < aboutContent.metrics.length - 1 ? 'sm:pr-7' : ''}`}
                >
                  <p className="font-display text-3xl font-bold tracking-tight text-[#252A30] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#647D91]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Location & Career Interests */}
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#626B75]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#647D91]" aria-hidden="true" />
                <span>{personalInfo.location}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Compass className="h-4 w-4 shrink-0 text-[#647D91]" aria-hidden="true" />
                <span>{aboutContent.careerInterests}</span>
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
