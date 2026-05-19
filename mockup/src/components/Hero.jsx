import { ArrowRight, Award, Clock3, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { businessDetails, trustSignals } from '../data';

const Hero = () => {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(184,138,82,0.24),_transparent_34%),radial-gradient(circle_at_20%_30%,_rgba(40,53,47,0.08),_transparent_28%)]" />

      <div className="section-shell relative z-10 pb-16 sm:pb-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(184,138,82,0.22)] bg-white/75 px-4 py-2 text-sm font-semibold text-[var(--color-brand-charcoal)] shadow-sm backdrop-blur">
              <MapPin className="h-4 w-4 text-[var(--color-brand-gold)]" />
              Axis Mall, New Town with South and North Kolkata experience centres
            </div>

            <h1 className="max-w-4xl text-5xl font-semibold leading-none text-[var(--color-brand-charcoal)] sm:text-6xl lg:text-7xl">
              Interiors that feel
              <span className="block text-[var(--color-brand-gold)]">premium, practical, and unmistakably yours.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-brand-stone)] sm:text-xl">
              Bosky Interior positions itself as a consultation-first Kolkata interior brand with stronger portfolio
              credibility, family-friendly planning, and a smoother path from first call to final handover.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="btn-primary text-base"
                id="hero-primary-cta"
              >
                Book Free Consultation
                <ArrowRight size={18} />
              </a>
              <a
                href={`https://wa.me/${businessDetails.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-base"
                id="hero-secondary-cta"
              >
                <MessageCircle size={18} />
                WhatsApp Inquiry
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {businessDetails.stats.map((item) => (
                <div key={item.label} className="luxury-card p-5">
                  <div className="text-3xl font-semibold text-[var(--color-brand-charcoal)]">{item.value}</div>
                  <div className="mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-stone)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_24px_70px_rgba(29,24,20,0.18)]">
              <video
                src="/remove_the_person_only_the_roo.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-[520px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[rgba(29,24,20,0.78)] via-[rgba(29,24,20,0.18)] to-transparent" />

              <div className="absolute inset-x-5 bottom-5 luxury-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="section-kicker">Lead Message</p>
                    <h3 className="mt-2 text-2xl font-semibold text-[var(--color-brand-charcoal)]">
                      Better portfolio trust. Cleaner consultation flow.
                    </h3>
                  </div>
                  <Sparkles className="mt-1 h-6 w-6 text-[var(--color-brand-gold)]" />
                </div>
                <p className="mt-3 text-sm leading-6 text-[var(--color-brand-stone)]">
                  This concept leans into Bosky&apos;s real strengths: award visibility, budget-packaging, experience
                  centres, and a premium-but-approachable interior story.
                </p>
              </div>
            </div>

            <div className="absolute -left-4 top-8 hidden rounded-[1.75rem] bg-[var(--color-brand-charcoal)] p-5 text-white shadow-2xl md:block">
              <div className="flex items-center gap-3">
                <Award className="h-5 w-5 text-[var(--color-brand-gold)]" />
                <div>
                  <div className="text-lg font-semibold">Award visibility</div>
                  <div className="text-sm text-white/70">Times Design Ikons East 2025 and more</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-10 hidden rounded-[1.75rem] bg-white p-5 shadow-2xl md:block">
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-[var(--color-brand-gold)]" />
                <div>
                  <div className="text-lg font-semibold text-[var(--color-brand-charcoal)]">Fast lead hook</div>
                  <div className="text-sm text-[var(--color-brand-stone)]">Free consultation, quote, showroom visit</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {trustSignals.map((signal) => (
            <div
              key={signal}
              className="flex items-center justify-center gap-3 rounded-full border border-[rgba(184,138,82,0.18)] bg-white/70 px-5 py-3 text-sm font-semibold text-[var(--color-brand-charcoal)] backdrop-blur"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-brand-gold)]" />
              {signal}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
