import { motion } from 'framer-motion';
import { partners, publications, studioHighlights } from '../data';

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-[2.25rem] bg-[var(--color-brand-charcoal)] p-8 text-white shadow-[0_26px_80px_rgba(29,24,20,0.22)] sm:p-10"
          >
            <p className="section-kicker text-[var(--color-brand-cream-strong)]">Studio Positioning</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Bosky already has awareness. The opportunity is making it feel more premium online.
            </h2>
            <p className="mt-6 text-lg leading-8 text-white/76">
              Publicly, the brand is strong on offers, locations, awards, and category breadth. This concept turns
              those scattered strengths into a cleaner story built around trust, finished work, and easier lead capture.
            </p>

            <div className="mt-10 grid gap-4">
              {studioHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-[1.6rem] border border-white/10 bg-white/6 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[var(--color-brand-cream-strong)]">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-white/70">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="space-y-6"
          >
            <div className="luxury-card p-8 sm:p-10">
              <p className="section-kicker">Proof Stack</p>
              <h3 className="mt-4 text-3xl font-semibold text-[var(--color-brand-charcoal)] sm:text-4xl">
                The right signals are already there. They just need a stronger layout hierarchy.
              </h3>
              <p className="mt-5 text-lg leading-8 text-[var(--color-brand-stone)]">
                Publications, trusted brand partnerships, and multi-location presence are powerful trust builders for a
                high-intent interior lead. This design elevates them instead of leaving them buried in long-scroll copy.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="luxury-card p-7">
                <h4 className="text-2xl font-semibold text-[var(--color-brand-charcoal)]">Featured In</h4>
                <div className="mt-5 flex flex-wrap gap-3">
                  {publications.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[rgba(107,75,53,0.12)] bg-[rgba(246,239,231,0.8)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-charcoal)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="luxury-card p-7">
                <h4 className="text-2xl font-semibold text-[var(--color-brand-charcoal)]">Trusted Partners</h4>
                <div className="mt-5 flex flex-wrap gap-3">
                  {partners.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[rgba(107,75,53,0.12)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-brand-charcoal)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
