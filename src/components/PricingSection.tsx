import { CalendarCheck, Check, Mail, MessageCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CUSTOMER_QUOTATIONS,
  MAJOR_PRICE_RANGE,
  MINOR_PRICE_RANGE,
  PRICING_PLANS,
  PricingPlan,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/projects';

interface PricingSectionProps {
  whatsappNumber: string;
  onSelectPlanForSlot: (plan: PricingPlan) => void;
}

export function PricingSection({
  whatsappNumber,
  onSelectPlanForSlot,
}: PricingSectionProps) {
  const quote = CUSTOMER_QUOTATIONS[1];

  return (
    <section id="pricing" className="relative py-20 sm:py-24">
      <div className="futuristic-hairline mb-20" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cyan-400">
              Basic / Minor ({MINOR_PRICE_RANGE}) · Major ({MAJOR_PRICE_RANGE})
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Transparent student pricing, negotiable based on your domain
            </h2>
            <p className="mt-4 text-base text-zinc-400 leading-relaxed">
              Every project includes complete working code, step-by-step setup documentation, and
              direct WhatsApp mentorship until your review is cleared.
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#0B101A]/90 border border-white/10 rounded-xl p-5">
            <p className="text-sm font-medium text-zinc-100 leading-relaxed">
              “{quote.text}”
            </p>
            <p className="mt-2 text-xs text-zinc-400">{quote.caption}</p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isHighlighted = Boolean(plan.recommended);
            const waHref = buildWhatsAppUrl(
              whatsappNumber,
              `Hi BuildCraft! I want to book a slot for ${plan.name} (${plan.priceRange}, negotiable by domain). Please share available topics and slot timing.`
            );

            return (
              <div
                key={plan.id}
                className={`rounded-xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isHighlighted
                    ? 'bg-[#0E1726] text-white border border-emerald-400/50'
                    : 'bg-[#0B101A]/95 text-white border border-white/10'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold tracking-tight text-white">
                      {plan.name}
                    </h3>
                    <span
                      className={`text-xs font-medium shrink-0 ${
                        isHighlighted ? 'text-emerald-400' : 'text-cyan-400'
                      }`}
                    >
                      {isHighlighted ? 'Final-Year Capstone' : 'Basic & Semester'}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-white">
                          {plan.priceRange}
                        </span>
                        <span className="text-xs font-medium text-emerald-400">
                          Negotiable
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{plan.negotiableNote}</p>
                    </div>
                    <span className="text-xs font-medium text-cyan-300">{plan.delivery}</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.includes.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-zinc-200 leading-snug"
                      >
                        <Check
                          className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectPlanForSlot(plan)}
                    className={`flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isHighlighted
                        ? 'bg-emerald-400 hover:bg-emerald-300 text-[#05070B]'
                        : 'bg-white hover:bg-zinc-200 text-[#05070B]'
                    }`}
                  >
                    <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{plan.ctaLabel}</span>
                  </button>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold rounded-lg border border-white/15 text-white bg-white/5 hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>WhatsApp Now</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/10 text-sm text-zinc-400">
          <p>
            Need custom modules, specific datasets, or urgent submission support? Prices are
            negotiable based on your project domain.
          </p>
          <a
            href={buildMailtoUrl(
              'Custom Domain Quote Inquiry — BuildCraft',
              `Hi BuildCraft Team,\n\nI would like to discuss pricing and slot availability for my project.\n\nProject Track (Basic/Minor ${MINOR_PRICE_RANGE} or Major ${MAJOR_PRICE_RANGE}): \nDomain: \nDeadline: `
            )}
            className="inline-flex items-center gap-2 font-semibold text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mail {CONTACT_EMAIL}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
