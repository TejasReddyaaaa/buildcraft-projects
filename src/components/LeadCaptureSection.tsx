import { ChangeEvent, DragEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  Copy,
  FileText,
  Mail,
  MessageCircle,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import {
  CONTACT_EMAIL,
  CUSTOMER_QUOTATIONS,
  DomainId,
  MAJOR_PRICE_RANGE,
  MINOR_PRICE_RANGE,
  PROJECT_DOMAINS,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../data/projects';

export interface PreselectedSlot {
  planId: 'minor' | 'major';
  domainId?: DomainId;
  topic: string;
}

interface UploadedProjectFile {
  name: string;
  sizeLabel: string;
  typeLabel: string;
}

interface LeadCaptureSectionProps {
  whatsappNumber: string;
  preselected: PreselectedSlot | null;
}

const PLAN_LABELS: Record<'minor' | 'major', string> = {
  minor: `Basic / Minor Project (${MINOR_PRICE_RANGE} — Negotiable by domain)`,
  major: `Major Project (${MAJOR_PRICE_RANGE} — Negotiable by domain)`,
};

const SLOT_WINDOWS = [
  'Today · Evening (5:00 PM – 9:00 PM)',
  'Tomorrow · Morning (10:00 AM – 1:00 PM)',
  'Tomorrow · Evening (5:00 PM – 9:00 PM)',
  'This Weekend · Flexible Call',
];

const DEADLINES = [
  'Urgent (Within 2–3 days)',
  'This week (4–7 days)',
  'Within 2 weeks',
  'Next month / Early booking',
];

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function LeadCaptureSection({
  whatsappNumber,
  preselected,
}: LeadCaptureSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [planId, setPlanId] = useState<'minor' | 'major'>('major');
  const [domainValue, setDomainValue] = useState<string>(PROJECT_DOMAINS[0].name);
  const [slotWindow, setSlotWindow] = useState(SLOT_WINDOWS[0]);
  const [topic, setTopic] = useState('');
  const [deadline, setDeadline] = useState(DEADLINES[1]);
  const [notes, setNotes] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedProjectFile[]>([]);
  const [uploadError, setUploadError] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    topic?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const slotQuote = CUSTOMER_QUOTATIONS[2];

  useEffect(() => {
    if (preselected) {
      setPlanId(preselected.planId);
      if (preselected.domainId) {
        const match = PROJECT_DOMAINS.find((d) => d.id === preselected.domainId);
        if (match) setDomainValue(match.name);
      }
      if (preselected.topic) {
        setTopic(preselected.topic);
      }
      setSubmitted(false);
      setErrors({});
    }
  }, [preselected]);

  function processIncomingFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setUploadError('');

    const accepted: UploadedProjectFile[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (file.size > MAX_FILE_BYTES) {
        setUploadError(`"${file.name}" exceeds 15 MB. Please upload a smaller PDF/DOC/PPT or share it directly on WhatsApp.`);
        continue;
      }
      const ext = file.name.split('.').pop()?.toUpperCase() || 'FILE';
      accepted.push({
        name: file.name,
        sizeLabel: formatFileSize(file.size),
        typeLabel: ext,
      });
    }

    if (accepted.length > 0) {
      setUploadedFiles((prev) => {
        const merged = [...prev];
        accepted.forEach((item) => {
          if (!merged.some((existing) => existing.name === item.name)) {
            merged.push(item);
          }
        });
        return merged.slice(0, 4);
      });
      if (!topic.trim()) {
        setTopic('Custom College Project (Details Attached)');
        setErrors((prev) => ({ ...prev, topic: undefined }));
      }
    }
  }

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    processIncomingFiles(e.target.files);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragOver(false);
    processIncomingFiles(e.dataTransfer.files);
  }

  function handleRemoveFile(fileName: string) {
    setUploadedFiles((prev) => prev.filter((f) => f.name !== fileName));
    setUploadError('');
  }

  const attachedFilesSummary =
    uploadedFiles.length > 0
      ? `College Project Files Attached: ${uploadedFiles
          .map((f) => `${f.name} (${f.sizeLabel})`)
          .join(', ')} — I will send these files directly in chat/email.`
      : null;

  const formattedMessage = [
    `Hi BuildCraft! I would like to book my project slot.`,
    `Name: ${name.trim() || 'Student'}`,
    phone.trim() ? `WhatsApp / Phone: ${phone.trim()}` : null,
    `Track: ${PLAN_LABELS[planId]}`,
    `Project Domain: ${domainValue}`,
    `Preferred Slot: ${slotWindow}`,
    `Project Topic / Idea: ${topic.trim() || 'Suggest best topics'}`,
    `Submission Deadline: ${deadline}`,
    attachedFilesSummary,
    notes.trim() ? `Additional Requirements: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const waHref = buildWhatsAppUrl(whatsappNumber, formattedMessage);
  const mailHref = buildMailtoUrl(
    `Slot Booking: ${
      planId === 'minor' ? `Minor (${MINOR_PRICE_RANGE})` : `Major (${MAJOR_PRICE_RANGE})`
    } — ${domainValue}`,
    formattedMessage
  );

  function validateForm(): boolean {
    const nextErrors: { name?: string; phone?: string; topic?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }

    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanDigits.length < 10 || cleanDigits.length > 15) {
      nextErrors.phone = 'Enter a valid 10-digit WhatsApp or mobile number.';
    }

    if (topic.trim().length < 3 && uploadedFiles.length === 0) {
      nextErrors.topic = 'Enter a topic idea, write "Suggest topics", or upload your college project file.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitted(true);
  }

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      setCopiedMessage(false);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section id="book-slot" className="relative py-20 sm:py-24">
      <div className="futuristic-hairline mb-20" />
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-cyan-400">
                Book Your Slot · Upload College Project Details
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Reserve your slot or upload your college project requirement
              </h2>
              <p className="mt-4 text-base text-zinc-400 leading-relaxed">
                Already have a college synopsis, IEEE base paper, or syllabus PDF? Upload your
                project details directly in the enquiry form, pick Basic/Minor ({MINOR_PRICE_RANGE})
                or Major ({MAJOR_PRICE_RANGE}), and connect with us on WhatsApp or email.
              </p>
            </div>

            <div className="bg-[#0B101A]/90 border border-white/10 rounded-xl p-5">
              <p className="text-sm font-medium text-zinc-100 leading-relaxed">
                “{slotQuote.text}”
              </p>
              <p className="mt-2 text-xs text-zinc-400">{slotQuote.caption}</p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3.5">
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-zinc-400">Basic / Minor Projects</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {MINOR_PRICE_RANGE} (Negotiable)
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-zinc-400">Major Projects</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {MAJOR_PRICE_RANGE} (Negotiable)
                </span>
              </div>
              <div className="flex items-start justify-between gap-4 text-sm">
                <span className="text-zinc-400">WhatsApp Reply Time</span>
                <span className="font-medium text-emerald-400">Under 15 minutes</span>
              </div>
              <div className="flex items-center justify-between gap-4 text-sm pt-2.5 border-t border-white/10">
                <span className="text-zinc-400">For further details, mail us</span>
                <div className="flex items-center gap-2">
                  <a
                    href={buildMailtoUrl(
                      'Project Slot Inquiry — BuildCraft',
                      `Hi BuildCraft Team,\n\nPlease share more details about Basic/Minor (${MINOR_PRICE_RANGE}) and Major (${MAJOR_PRICE_RANGE}) project slots.`
                    )}
                    className="font-mono text-xs font-semibold text-emerald-400 hover:underline underline-offset-4"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <a
                href={buildWhatsAppUrl(
                  whatsappNumber,
                  `Hi BuildCraft! I want to share my college project details and book a slot (${MINOR_PRICE_RANGE} Minor / ${MAJOR_PRICE_RANGE} Major).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 hover:underline underline-offset-4 transition-colors"
              >
                <span>Skip the form and send your project PDF on WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0B101A]/95 border border-white/15 rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-400/15 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Your project slot & details brief is ready
                    </h3>
                    <p className="mt-1 text-sm text-zinc-400">
                      Tap WhatsApp below for immediate confirmation, or email this brief to{' '}
                      <span className="font-mono text-zinc-200">{CONTACT_EMAIL}</span>.
                    </p>
                  </div>
                </div>

                <div className="bg-[#05070B] border border-white/10 rounded-lg p-4">
                  <p className="text-xs font-medium text-cyan-400 mb-2">
                    Prepared Slot & Enquiry Brief
                  </p>
                  <pre className="text-sm text-zinc-200 whitespace-pre-wrap font-sans leading-relaxed">
                    {formattedMessage}
                  </pre>
                </div>

                {uploadedFiles.length > 0 && (
                  <div className="bg-[#070B12] border border-cyan-400/25 rounded-lg p-4 text-xs text-zinc-300 leading-relaxed">
                    <p className="font-semibold text-cyan-300">
                      Attached College Document{uploadedFiles.length > 1 ? 's' : ''} Noted:
                    </p>
                    <p className="mt-1">
                      {uploadedFiles.map((f) => `${f.name} (${f.sizeLabel})`).join(' · ')} — Drop
                      {uploadedFiles.length > 1 ? ' these files' : ' this file'} straight into the
                      WhatsApp chat or your email to <span className="font-mono">{CONTACT_EMAIL}</span>{' '}
                      once it opens so our developer can review your exact syllabus.
                    </p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Confirm Slot on WhatsApp</span>
                  </a>

                  <a
                    href={mailHref}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 text-sm font-semibold text-white bg-white/5 border border-white/15 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-3 text-sm font-medium text-zinc-300 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit slot details</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Select Project Track (Negotiable by Domain)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {(['minor', 'major'] as const).map((id) => {
                      const active = planId === id;
                      const label = id === 'minor' ? 'Basic / Minor' : 'Major Project';
                      const price = id === 'minor' ? MINOR_PRICE_RANGE : MAJOR_PRICE_RANGE;

                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPlanId(id)}
                          aria-pressed={active}
                          className={`min-h-[54px] px-4 py-3 rounded-lg border text-left transition-colors duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-emerald-400/15 text-white border-emerald-400'
                              : 'bg-[#070B12] text-zinc-300 border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold whitespace-nowrap">{label}</p>
                            <p className="text-[11px] text-zinc-400">
                              Full guide & support included
                            </p>
                          </div>
                          <span
                            className={`font-mono text-base font-bold tabular-nums whitespace-nowrap ${
                              active ? 'text-emerald-400' : 'text-zinc-200'
                            }`}
                          >
                            {price}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="slot-domain"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Project Domain
                    </label>
                    <select
                      id="slot-domain"
                      value={domainValue}
                      onChange={(e) => setDomainValue(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border border-white/15 rounded-lg text-white focus:border-emerald-400 transition-colors"
                    >
                      {PROJECT_DOMAINS.map((domain) => (
                        <option key={domain.id} value={domain.name} className="bg-[#0B101A]">
                          {domain.name}
                        </option>
                      ))}
                      <option value="Other / Custom Domain" className="bg-[#0B101A]">
                        Other / Custom Domain
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="slot-window"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Preferred Discussion Slot
                    </label>
                    <select
                      id="slot-window"
                      value={slotWindow}
                      onChange={(e) => setSlotWindow(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border border-white/15 rounded-lg text-white focus:border-emerald-400 transition-colors"
                    >
                      {SLOT_WINDOWS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#0B101A]">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g., Arjun Verma"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border rounded-lg text-white placeholder:text-zinc-500 transition-colors ${
                        errors.name
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/15 focus:border-emerald-400'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-phone"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      WhatsApp / Mobile Number
                    </label>
                    <input
                      id="lead-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g., 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border rounded-lg text-white placeholder:text-zinc-500 transition-colors font-mono tabular-nums ${
                        errors.phone
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/15 focus:border-emerald-400'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="lead-topic"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Project Title or Idea
                    </label>
                    <input
                      id="lead-topic"
                      type="text"
                      value={topic}
                      onChange={(e) => {
                        setTopic(e.target.value);
                        if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
                      }}
                      placeholder="e.g., Deepfake Image Generator"
                      aria-invalid={Boolean(errors.topic)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border rounded-lg text-white placeholder:text-zinc-500 transition-colors ${
                        errors.topic
                          ? 'border-red-400 focus:border-red-400'
                          : 'border-white/15 focus:border-emerald-400'
                      }`}
                    />
                    {errors.topic && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.topic}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-timeline"
                      className="block text-sm font-medium text-zinc-200 mb-1.5"
                    >
                      Submission Deadline
                    </label>
                    <select
                      id="lead-timeline"
                      value={deadline}
                      onChange={(e) => setDeadline(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-[#070B12] border border-white/15 rounded-lg text-white focus:border-emerald-400 transition-colors"
                    >
                      {DEADLINES.map((item) => (
                        <option key={item} value={item} className="bg-[#0B101A]">
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Upload Your College Project Details */}
                <div>
                  <label
                    htmlFor="project-file-upload"
                    className="block text-sm font-medium text-zinc-200 mb-1.5"
                  >
                    Upload Your College Project Details (Optional)
                  </label>
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragOver(true);
                    }}
                    onDragLeave={() => setIsDragOver(false)}
                    onDrop={handleDrop}
                    className={`rounded-lg border border-dashed p-4 transition-colors ${
                      isDragOver
                        ? 'border-emerald-400 bg-emerald-400/10'
                        : 'border-white/20 bg-[#070B12] hover:border-cyan-400/50'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      id="project-file-upload"
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                          <Upload className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white">
                            Drop your college synopsis, abstract, IEEE base paper, or syllabus
                          </p>
                          <p className="mt-0.5 text-[11px] text-zinc-400">
                            Supports PDF, DOC/DOCX, PPT, TXT, or screenshots (up to 15 MB)
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[38px] px-3.5 py-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Browse File
                      </button>
                    </div>

                    {uploadedFiles.length > 0 && (
                      <ul className="mt-3 pt-3 border-t border-white/10 space-y-2">
                        {uploadedFiles.map((file) => (
                          <li
                            key={file.name}
                            className="flex items-center justify-between gap-3 bg-[#0B101A] border border-white/10 rounded-md px-3 py-2 text-xs"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <FileText
                                className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-zinc-100 truncate">{file.name}</span>
                              <span className="font-mono text-[11px] text-zinc-400 shrink-0">
                                {file.typeLabel} · {file.sizeLabel}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveFile(file.name)}
                              aria-label={`Remove ${file.name}`}
                              className="p-1 rounded text-zinc-400 hover:text-white hover:bg-white/10 cursor-pointer shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {uploadError && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                      {uploadError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-notes"
                    className="block text-sm font-medium text-zinc-200 mb-1.5"
                  >
                    Specific Tech Stack or College Format (Optional)
                  </label>
                  <textarea
                    id="lead-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Python + React, IEEE report format, or custom budget discussion..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#070B12] border border-white/15 rounded-lg text-white placeholder:text-zinc-500 focus:border-emerald-400 transition-colors resize-none"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book Your Slot Now</span>
                  </button>
                  <p className="text-xs text-zinc-400">
                    Free slot reservation · Prices negotiable by domain
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
