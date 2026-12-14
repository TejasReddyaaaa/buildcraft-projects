import { useState } from 'react';
import { CalendarCheck, Mail, MessageCircle } from 'lucide-react';
import { FuturisticBackdrop } from './components/FuturisticBackdrop';
import { Navbar } from './components/Navbar';
import { Hero3DVisual } from './components/Hero3DVisual';
import { DomainsSection } from './components/DomainsSection';
import { FlagshipProjectSection } from './components/FlagshipProjectSection';
import { PricingSection } from './components/PricingSection';
import { LeadCaptureSection, PreselectedSlot } from './components/LeadCaptureSection';
import { WhatsAppChatDrawer } from './components/WhatsAppChatDrawer';
import {
  CONTACT_EMAIL,
  CUSTOMER_QUOTATIONS,
  DEFAULT_WHATSAPP_NUMBER,
  DomainId,
  MAJOR_PRICE_RANGE,
  MINOR_PRICE_RANGE,
  PROCESS_STEPS,
  PROJECT_DOMAINS,
  PricingPlan,
  ProjectCategory,
  ProjectDomain,
  STUDENT_OUTCOMES,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from './data/projects';

export default function App() {
  const whatsappNumber = DEFAULT_WHATSAPP_NUMBER;
  const [heroDomainId, setHeroDomainId] = useState<DomainId>('ai-ml');
  const [heroTrack, setHeroTrack] = useState<'minor' | 'major'>('major');
  const [preselectedSlot, setPreselectedSlot] = useState<PreselectedSlot | null>(null);
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);

  const heroQuote = CUSTOMER_QUOTATIONS[0];
  const activeHeroDomain =
    PROJECT_DOMAINS.find((d) => d.id === heroDomainId) || PROJECT_DOMAINS[0];

  function scrollToSlotBooking(slot?: PreselectedSlot) {
    if (slot) {
      setPreselectedSlot(slot);
    }
    const section = document.getElementById('book-slot');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function handleBookDomainIdea(
    domain: ProjectDomain,
    track: ProjectCategory,
    topic: string
  ) {
    setHeroDomainId(domain.id);
    scrollToSlotBooking({
      planId: track,
      domainId: domain.id,
      topic: topic || domain.sampleTopics[0] || '',
    });
  }

  function handleSelectPlanForSlot(plan: PricingPlan) {
    scrollToSlotBooking({
      planId: plan.id,
      domainId: heroDomainId,
      topic: '',
    });
  }

  function handleBookDeepfakeSlot() {
    setHeroDomainId('ai-ml');
    scrollToSlotBooking({
      planId: 'major',
      domainId: 'ai-ml',
      topic: 'Deepfake Image Generator',
    });
  }

  function handleUploadOwnProject() {
    scrollToSlotBooking({
      planId: heroTrack,
      domainId: heroDomainId,
      topic: '',
    });
  }

  const instantHeroWaHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hi BuildCraft! I want to book a slot for a ${
      heroTrack === 'minor'
        ? `Basic/Minor Project (${MINOR_PRICE_RANGE})`
        : `Major Project (${MAJOR_PRICE_RANGE})`
    } in ${activeHeroDomain.name}. Please share demo options and negotiable domain pricing.`
  );

  return (
    <div id="top" className="relative min-h-screen flex flex-col bg-[#05070B] text-zinc-100">
      <FuturisticBackdrop />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar
          onBookSlotClick={() =>
            scrollToSlotBooking({
              planId: heroTrack,
              domainId: heroDomainId,
              topic: '',
            })
          }
        />

        <main className="flex-1">
          {/* Futuristic Hero with Instant Lead Selector + Interactive 3D Centerpiece */}
          <section className="pt-10 pb-16 sm:pt-14 sm:pb-20">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <p className="text-sm font-medium text-cyan-400">
                    Basic / Minor ({MINOR_PRICE_RANGE}) · Major ({MAJOR_PRICE_RANGE}) · 6 Domains
                  </p>

                  <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-white leading-[1.07] text-balance">
                    Next-gen Minor & Major projects built for top reviews
                  </h1>

                  <p className="mt-5 text-base sm:text-lg text-zinc-400 leading-relaxed max-w-xl">
                    Working source code, full setup guide, and 1-on-1 viva mentorship across AI &
                    ML, Full-Stack, Data Science, Cybersecurity, IoT, and Mobile Apps. Prices are
                    negotiable based on your project domain.
                  </p>

                  {/* Customer-attracting quotation */}
                  <div className="mt-6 pt-5 border-t border-white/10 max-w-xl">
                    <p className="text-sm font-medium text-zinc-100 leading-relaxed">
                      “{heroQuote.text}”
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">{heroQuote.caption}</p>
                  </div>

                  {/* High-Conversion Instant Slot Launcher */}
                  <div className="mt-7 bg-[#0B101A]/95 border border-white/15 rounded-xl p-4 sm:p-5 max-w-xl space-y-3.5">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-semibold text-white">Instant Slot Launcher</p>
                      <span className="text-[11px] font-mono text-emerald-400 tabular-nums">
                        {heroTrack === 'minor' ? MINOR_PRICE_RANGE : MAJOR_PRICE_RANGE} ·
                        Negotiable
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHeroTrack('minor')}
                        aria-pressed={heroTrack === 'minor'}
                        className={`min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          heroTrack === 'minor'
                            ? 'bg-emerald-400/15 border-emerald-400 text-emerald-300'
                            : 'bg-[#070B12] border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        Basic / Minor ({MINOR_PRICE_RANGE})
                      </button>
                      <button
                        type="button"
                        onClick={() => setHeroTrack('major')}
                        aria-pressed={heroTrack === 'major'}
                        className={`min-h-[40px] px-3 py-2 text-xs font-semibold rounded-lg border transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                          heroTrack === 'major'
                            ? 'bg-emerald-400/15 border-emerald-400 text-emerald-300'
                            : 'bg-[#070B12] border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        Major ({MAJOR_PRICE_RANGE})
                      </button>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      <a
                        href={instantHeroWaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Book Slot on WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleUploadOwnProject}
                        className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                      >
                        <CalendarCheck
                          className="w-4 h-4 shrink-0 text-cyan-400"
                          aria-hidden="true"
                        />
                        <span>Upload Project Details</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-zinc-400">
                    For further details, mail us directly at{' '}
                    <a
                      href={buildMailtoUrl(
                        'Project Details Inquiry — BuildCraft',
                        `Hi BuildCraft Team,\n\nPlease share further details on Basic/Minor (${MINOR_PRICE_RANGE}) and Major (${MAJOR_PRICE_RANGE}) projects.`
                      )}
                      className="font-mono font-semibold text-emerald-400 hover:underline underline-offset-2"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <Hero3DVisual
                    activeDomainId={heroDomainId}
                    onSelectDomain={(id) => {
                      setHeroDomainId(id);
                    }}
                  />
                </div>
              </div>

              {/* Full-Width 4-Column Proof Strip */}
              <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    {MINOR_PRICE_RANGE}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Basic & Minor builds (negotiable by domain)
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-emerald-400 tabular-nums">
                    {MAJOR_PRICE_RANGE}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Final-year Major builds with full viva prep
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-cyan-400 tabular-nums">
                    6 Domains
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    AI/ML, Web, Data Science, Cyber, IoT & Mobile
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                    &lt; 15 min
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">
                    Direct developer response on WhatsApp
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Multi-Domain Section */}
          <DomainsSection
            activeDomainId={heroDomainId}
            whatsappNumber={whatsappNumber}
            onBookDomainIdea={handleBookDomainIdea}
          />

          {/* Flagship Best Project Showcase: Deepfake Image Generator */}
          <FlagshipProjectSection
            whatsappNumber={whatsappNumber}
            onBookDeepfakeSlot={handleBookDeepfakeSlot}
            onUploadOwnProject={handleUploadOwnProject}
          />

          {/* Transparent Pricing Tiers */}
          <PricingSection
            whatsappNumber={whatsappNumber}
            onSelectPlanForSlot={handleSelectPlanForSlot}
          />

          {/* Process + Adjacent Student Proof */}
          <section id="process" className="relative py-20 sm:py-24">
            <div className="futuristic-hairline mb-20" />
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-cyan-400">
                  Full Guide & Viva Support Process
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  From slot reservation to confident viva delivery
                </h2>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="pt-5 border-t border-white/15">
                    <p className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                      {step.number}
                    </p>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Attributable Student Outcomes adjacent to process claims */}
              <div className="mt-20 pt-14 border-t border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-zinc-400">
                      Verified Student Submissions
                    </p>
                    <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                      Recent Basic/Minor & Major deliveries
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToSlotBooking()}
                    className="text-sm font-semibold text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer text-left"
                  >
                    Book your slot now →
                  </button>
                </div>

                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {STUDENT_OUTCOMES.map((item) => (
                    <figure
                      key={item.id}
                      className="bg-[#0B101A]/90 border border-white/10 rounded-xl p-6 flex flex-col justify-between"
                    >
                      <blockquote className="text-sm text-zinc-300 leading-relaxed">
                        “{item.quote}”
                      </blockquote>
                      <figcaption className="mt-6 pt-4 border-t border-white/10">
                        <p className="text-sm font-semibold text-white">{item.name}</p>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {item.role} · {item.institution}
                        </p>
                        <p className="font-mono text-xs text-emerald-400 font-medium mt-1.5 tabular-nums">
                          {item.projectType}
                        </p>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Main Lead Capture, Upload College Project Details & Slot Booking */}
          <LeadCaptureSection
            whatsappNumber={whatsappNumber}
            preselected={preselectedSlot}
          />
        </main>

        {/* Quiet Footer (Strictly Direct Contact: WhatsApp + Email, zero social links) */}
        <footer className="border-t border-white/10 bg-[#05070B]/95 py-12">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-display text-base font-bold text-white">BuildCraft</p>
              <p className="mt-1 text-xs text-zinc-400">
                Basic / Minor ({MINOR_PRICE_RANGE}) · Major ({MAJOR_PRICE_RANGE}) · Negotiable by
                project domain
              </p>
              <p className="mt-1.5 text-xs text-zinc-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                <span>For further details, mail us at</span>
                <a
                  href={buildMailtoUrl(
                    'Project Details Inquiry — BuildCraft',
                    `Hi BuildCraft Team,\n\nPlease share further details on Basic/Minor (${MINOR_PRICE_RANGE}) and Major (${MAJOR_PRICE_RANGE}) project slots.`
                  )}
                  className="font-mono font-semibold text-emerald-400 hover:underline underline-offset-2"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
              <a href="#domains" className="hover:text-white transition-colors">
                Domains
              </a>
              <a href="#projects" className="hover:text-white transition-colors">
                Best Project
              </a>
              <a href="#pricing" className="hover:text-white transition-colors">
                Pricing
              </a>
              <a href="#book-slot" className="hover:text-white transition-colors">
                Book Slot
              </a>
            </div>
          </div>
        </footer>
      </div>

      <WhatsAppChatDrawer
        isOpen={chatDrawerOpen}
        onOpen={() => setChatDrawerOpen(true)}
        onClose={() => setChatDrawerOpen(false)}
        whatsappNumber={whatsappNumber}
      />
    </div>
  );
}
