import { useState } from 'react';
import { ArrowUpRight, CalendarCheck, MessageCircle } from 'lucide-react';
import {
  DomainId,
  MAJOR_PRICE_RANGE,
  MINOR_PRICE_RANGE,
  PROJECT_DOMAINS,
  ProjectCategory,
  ProjectDomain,
  buildWhatsAppUrl,
} from '../data/projects';

interface DomainsSectionProps {
  activeDomainId: DomainId;
  whatsappNumber: string;
  onBookDomainIdea: (domain: ProjectDomain, track: ProjectCategory, topic: string) => void;
}

export function DomainsSection({
  activeDomainId,
  whatsappNumber,
  onBookDomainIdea,
}: DomainsSectionProps) {
  const [selectedIdeaTrack, setSelectedIdeaTrack] = useState<
    Record<DomainId, ProjectCategory>
  >({
    'ai-ml': 'major',
    'full-stack': 'major',
    'data-science': 'minor',
    cybersecurity: 'minor',
    'iot-systems': 'minor',
    'mobile-apps': 'major',
  });

  return (
    <section id="domains" className="relative py-20 sm:py-24">
      <div className="futuristic-hairline mb-20" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">
              What Projects We Build In Each Domain
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Explore project ideas across 6 specialized domains
            </h2>
            <p className="mt-3 text-base text-zinc-400 leading-relaxed">
              Switch between Basic/Minor ({MINOR_PRICE_RANGE}) and Major ({MAJOR_PRICE_RANGE}) ideas
              inside any domain, or click an idea directly to book your slot. Prices are negotiable
              based on your domain.
            </p>
          </div>
          <p className="text-xs font-medium text-zinc-400 max-w-xs lg:text-right">
            Tap any project title below to pre-fill your slot booking form immediately.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECT_DOMAINS.map((domain, idx) => {
            const isActive = domain.id === activeDomainId;
            const currentTrack = selectedIdeaTrack[domain.id] || 'major';
            const visibleIdeas =
              currentTrack === 'minor' ? domain.minorIdeas : domain.majorIdeas;

            const waHref = buildWhatsAppUrl(
              whatsappNumber,
              `Hi BuildCraft! I am interested in a ${
                currentTrack === 'minor'
                  ? `Basic/Minor (${MINOR_PRICE_RANGE})`
                  : `Major (${MAJOR_PRICE_RANGE})`
              } project in ${domain.name}. Can you share demo options?`
            );

            return (
              <div
                key={domain.id}
                className={`rounded-xl p-6 border flex flex-col justify-between transition-colors duration-150 ${
                  isActive
                    ? 'bg-[#0F172A]/95 border-emerald-400/50'
                    : 'bg-[#0B101A]/90 border-white/10 hover:border-cyan-400/35'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                      Minor {domain.minorRange} · Major {domain.majorRange}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-white">
                    {domain.name}
                  </h3>
                  <p className="mt-1 text-xs text-cyan-300/90 font-medium">
                    Ideal for: {domain.bestFor}
                  </p>
                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {domain.description}
                  </p>

                  {/* Interactive Minor vs Major Idea Switcher */}
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-medium text-zinc-400">
                        Projects you can do
                      </span>
                      <div
                        role="tablist"
                        aria-label={`${domain.name} project tier ideas`}
                        className="inline-flex items-center p-0.5 bg-[#05070B] border border-white/10 rounded-md"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTrack === 'minor'}
                          onClick={() =>
                            setSelectedIdeaTrack((prev) => ({
                              ...prev,
                              [domain.id]: 'minor',
                            }))
                          }
                          className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                            currentTrack === 'minor'
                              ? 'bg-emerald-400 text-[#05070B]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          Minor {MINOR_PRICE_RANGE}
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={currentTrack === 'major'}
                          onClick={() =>
                            setSelectedIdeaTrack((prev) => ({
                              ...prev,
                              [domain.id]: 'major',
                            }))
                          }
                          className={`px-2 py-1 text-[11px] font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                            currentTrack === 'major'
                              ? 'bg-emerald-400 text-[#05070B]'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          Major {MAJOR_PRICE_RANGE}
                        </button>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {visibleIdeas.map((idea) => (
                        <li key={idea}>
                          <button
                            type="button"
                            onClick={() => onBookDomainIdea(domain, currentTrack, idea)}
                            className="w-full text-left group/idea flex items-start justify-between gap-2 text-xs text-zinc-200 hover:text-emerald-300 transition-colors cursor-pointer py-0.5"
                          >
                            <span>· {idea}</span>
                            <ArrowUpRight
                              className="w-3.5 h-3.5 text-zinc-500 group-hover/idea:text-emerald-400 shrink-0 mt-0.5 transition-colors"
                              aria-hidden="true"
                            />
                          </button>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 pt-3 border-t border-white/10 text-xs text-zinc-400 leading-relaxed">
                      {domain.deliverablesNote}
                    </p>
                    <p className="mt-2 text-[11px] font-mono text-cyan-300/80">
                      {domain.techStack}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      onBookDomainIdea(domain, currentTrack, visibleIdeas[0] || '')
                    }
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-emerald-400 hover:bg-emerald-300 text-[#05070B]'
                        : 'bg-white/10 hover:bg-emerald-400 hover:text-[#05070B] text-white'
                    }`}
                  >
                    <CalendarCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>
                      Book{' '}
                      {currentTrack === 'minor'
                        ? `Minor (${MINOR_PRICE_RANGE})`
                        : `Major (${MAJOR_PRICE_RANGE})`}
                    </span>
                  </button>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3 py-2 text-xs font-medium text-zinc-200 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <MessageCircle
                      className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
