import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Cpu,
  FileText,
  Layers,
  MessageCircle,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  MAJOR_PRICE_RANGE,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/projects';

interface FlagshipProjectSectionProps {
  whatsappNumber: string;
  onBookDeepfakeSlot: () => void;
  onUploadOwnProject: () => void;
}

type SpotlightTab = 'highlights' | 'pipeline' | 'deliverables';

const KEY_HIGHLIGHTS = [
  {
    title: 'High-Fidelity Identity Synthesis Engine',
    detail:
      'Built on modern Python deep-learning pipelines combining facial landmark alignment, latent identity encoding, and post-processing restoration for crisp, realistic visual output.',
  },
  {
    title: 'Interactive Web Interface for Live Viva Demos',
    detail:
      'Runs through a clean browser UI—upload source and target frames live in front of your review panel and generate side-by-side comparisons without touching terminal scripts.',
  },
  {
    title: 'Quantitative Evaluation & Quality Metrics',
    detail:
      'Automatically outputs SSIM, PSNR, and visual fidelity comparison tables so your final-year report and faculty slides carry real experimental proof.',
  },
  {
    title: 'Responsible AI Watermarking & Detection Notes',
    detail:
      'Includes synthetic output watermarking and forensic detection discussion points—the exact ethical AI questions external examiners ask during Major project vivas.',
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    name: 'Face Detection & Alignment',
    tech: 'Landmark extraction, bounding-box normalization & lighting balance',
  },
  {
    step: '02',
    name: 'Identity Feature Encoding',
    tech: 'Deep embedding vector preserving key facial geometry & expression cues',
  },
  {
    step: '03',
    name: 'Generative Synthesis & Blending',
    tech: 'Neural decoder synthesis with seamless boundary & skin-tone harmonization',
  },
  {
    step: '04',
    name: 'Enhancement & Metrics Export',
    tech: 'Super-resolution sharpening, SSIM/PSNR scoring & watermark tagging',
  },
];

const VIVA_DELIVERABLES = [
  'Complete, cleanly structured Python + Web UI source code',
  'Pre-configured model setup & Google Colab / local GPU run guide',
  'Full college project report draft (Abstract, Literature Review, Methodology, Results)',
  'Architecture diagrams (System Flow, DFD, Use-Case & Neural Pipeline)',
  'Ready-to-present PowerPoint deck + top 25 viva questions with clear answers',
  '1-on-1 live walkthrough & WhatsApp troubleshooting until your final review',
];

export function FlagshipProjectSection({
  whatsappNumber,
  onBookDeepfakeSlot,
  onUploadOwnProject,
}: FlagshipProjectSectionProps) {
  const [activeTab, setActiveTab] = useState<SpotlightTab>('highlights');

  const deepfakeWaHref = buildWhatsAppUrl(
    whatsappNumber,
    `Hi BuildCraft! I saw your flagship "Deepfake Image Generator" project (${MAJOR_PRICE_RANGE}, negotiable). Please share the live demo preview and available slot timing.`
  );

  const deepfakeMailHref = buildMailtoUrl(
    'Flagship Project Demo Request: Deepfake Image Generator',
    `Hi BuildCraft Team,\n\nI am interested in your flagship "Deepfake Image Generator" Major project (${MAJOR_PRICE_RANGE}, negotiable). Please share live demo details and slot availability.`
  );

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="futuristic-hairline mb-20" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-400">
              Our Best Completed Project · Flagship Showcase
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Deepfake Image Generator — built, tested, and viva-ready
            </h2>
            <p className="mt-3 text-base text-zinc-400 leading-relaxed">
              One of our most requested final-year AI builds. Engineered end-to-end with a clean
              demo interface, real evaluation metrics, and complete academic documentation.
            </p>
          </div>

          <button
            type="button"
            onClick={onUploadOwnProject}
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4 whitespace-nowrap cursor-pointer self-start lg:self-end"
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Have your own college project? Upload details</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Flagship Spotlight Surface */}
        <div className="mt-10 bg-[#0B101A]/95 border border-emerald-400/35 rounded-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Architectural Visual & Spec Column */}
            <div className="lg:col-span-5 bg-[#070B12] border-b lg:border-b-0 lg:border-r border-white/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-emerald-400">
                  Flagship Build · AI & Computer Vision · Major Project
                </p>
                <h3 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                  Deepfake Image Generator
                </h3>
                <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">
                  An interactive deep-learning facial synthesis & quality evaluation system designed
                  to stand out in CSE, AI/DS, and MCA final-year panel evaluations.
                </p>

                {/* Procedural Architectural Neural Pipeline Schematic */}
                <div className="mt-6 rounded-xl border border-white/10 bg-[#0B101A] p-5">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pb-3 border-b border-white/10">
                    <span>Synthesis Pipeline</span>
                    <span className="text-cyan-400">PyTorch · Python · React UI</span>
                  </div>

                  <div className="mt-4 space-y-3">
                    {PIPELINE_STAGES.map((stage) => (
                      <div
                        key={stage.step}
                        className="flex items-start gap-3 text-xs leading-snug"
                      >
                        <span className="font-mono font-semibold text-emerald-400 tabular-nums shrink-0 mt-0.5">
                          {stage.step}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-zinc-100">{stage.name}</p>
                          <p className="text-zinc-400 mt-0.5">{stage.tech}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-white/10 flex items-baseline justify-between gap-4">
                <div>
                  <p className="text-xs text-zinc-400">Major Project Starting Price</p>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="font-mono text-3xl font-bold text-white tabular-nums">
                      {MAJOR_PRICE_RANGE}
                    </span>
                    <span className="text-xs font-medium text-emerald-400">
                      Negotiable by scope
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-zinc-400">Delivery</p>
                  <p className="text-sm font-semibold text-cyan-300 mt-0.5">2–4 Days</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Highlights & Lead Conversion Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                {/* Interactive Inspector Tabs */}
                <div
                  role="tablist"
                  aria-label="Inspect Deepfake Image Generator details"
                  className="inline-flex items-center p-1 bg-[#05070B] border border-white/10 rounded-lg overflow-x-auto max-w-full"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'highlights'}
                    onClick={() => setActiveTab('highlights')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'highlights'
                        ? 'bg-emerald-400 text-[#05070B]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Cpu className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Key Highlights</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'pipeline'}
                    onClick={() => setActiveTab('pipeline')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'pipeline'
                        ? 'bg-emerald-400 text-[#05070B]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Why Examiners Pick It</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'deliverables'}
                    onClick={() => setActiveTab('deliverables')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'deliverables'
                        ? 'bg-emerald-400 text-[#05070B]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>What You Receive</span>
                  </button>
                </div>

                {/* Tab Panel Content */}
                <div className="mt-6">
                  {activeTab === 'highlights' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {KEY_HIGHLIGHTS.map((item) => (
                        <div
                          key={item.title}
                          className="p-4 rounded-lg bg-[#070B12] border border-white/10"
                        >
                          <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                          <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {activeTab === 'pipeline' && (
                    <div className="space-y-4">
                      <div className="p-5 rounded-lg bg-[#070B12] border border-white/10 space-y-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-white">
                          <ShieldCheck
                            className="w-4 h-4 text-emerald-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>Built for Live External Viva Confidence</span>
                        </div>
                        <p className="text-sm text-zinc-300 leading-relaxed">
                          Most student AI projects fail during review because they only show static
                          Jupyter notebooks or broken scripts. Our Deepfake Image Generator runs
                          through a clean web dashboard with side-by-side inputs, generated output,
                          SSIM/PSNR quality metrics, and an ethical watermark check—so you can run a
                          live 3-minute demonstration cleanly on your laptop or cloud GPU.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 rounded-lg bg-[#070B12] border border-white/10">
                          <p className="font-mono text-lg font-bold text-emerald-400 tabular-nums">
                            Live UI
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            No messy terminal commands required during panel demo
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-[#070B12] border border-white/10">
                          <p className="font-mono text-lg font-bold text-cyan-400 tabular-nums">
                            SSIM / PSNR
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            Real numerical evaluation graphs included for your report
                          </p>
                        </div>
                        <div className="p-4 rounded-lg bg-[#070B12] border border-white/10">
                          <p className="font-mono text-lg font-bold text-white tabular-nums">
                            1-on-1 Prep
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            Full code explanation over WhatsApp before submission
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'deliverables' && (
                    <ul className="space-y-3 bg-[#070B12] border border-white/10 rounded-lg p-5">
                      {VIVA_DELIVERABLES.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-zinc-200 leading-snug"
                        >
                          <Check
                            className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Direct Conversion Action Strip */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={deepfakeWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Get Deepfake Demo on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={onBookDeepfakeSlot}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <CalendarCheck
                      className="w-4 h-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>Book Slot ({MAJOR_PRICE_RANGE})</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                  <span>
                    Want to customize this for your college title or swap modules? Prices stay
                    negotiable.
                  </span>
                  <a
                    href={deepfakeMailHref}
                    className="font-mono text-emerald-400 hover:underline underline-offset-2 whitespace-nowrap"
                  >
                    Mail {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
