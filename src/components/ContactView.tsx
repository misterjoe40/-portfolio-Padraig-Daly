import React, { useState } from 'react';
import { Check, Copy, Loader2, Mail, Phone, Send } from 'lucide-react';
import { PortfolioSettings } from '../types/portfolio';
import { SocialRow } from './SocialIcons';

interface ContactViewProps {
  settings: PortfolioSettings;
}

const SERVICE_OPTIONS = [
  '3D Character / Creature Modeling',
  'Game Development & Unity Assets',
  'TV, Film & Event Prop Design',
  'CAD & 3D Printing (FDM / SLA)',
  'Photogrammetry & VR Assets',
  '3D Animation, Music Video & Editing',
];

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'fallback';

export const ContactView: React.FC<ContactViewProps> = ({ settings }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [statusNote, setStatusNote] = useState('');
  const [error, setError] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'summary' | null>(null);

  const buildInquirySummary = () =>
    `Name: ${name}\nEmail: ${email}\nDiscipline: ${service}\nTimeline: ${timeline || 'Flexible'}\n\nMessage:\n${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Silently ignore bot submissions that fill the hidden honeypot field
    if (honeypot.trim()) {
      setStatus('sent');
      return;
    }

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setStatusNote('');
    setStatus('sending');

    try {
      const endpoint = `https://formsubmit.co/ajax/${encodeURIComponent(settings.email)}`;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          discipline: service,
          timeline: timeline.trim() || 'Flexible',
          message: message.trim(),
          _subject: `[Portfolio Inquiry] ${service} — ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: honeypot,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };

      const isOk =
        response.ok && (payload.success === true || payload.success === 'true');

      if (isOk) {
        setStatusNote(payload.message || '');
        setStatus('sent');
      } else {
        setStatusNote(
          payload.message ||
            'Direct delivery could not be completed automatically from this browser.'
        );
        setStatus('fallback');
      }
    } catch {
      setStatusNote(
        'Direct delivery was blocked by a browser extension or network filter.'
      );
      setStatus('fallback');
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${service} — ${name || 'New Project'}`);
    const body = encodeURIComponent(buildInquirySummary());
    return `mailto:${settings.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async (value: string, field: 'email' | 'phone' | 'summary') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setStatusNote('');
    setName('');
    setEmail('');
    setTimeline('');
    setMessage('');
    setHoneypot('');
  };

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, '')}`;

  return (
    <section className="mx-auto max-w-[1360px] px-6 lg:px-10 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left Details Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-zinc-500">
              Contact Me · {settings.location}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-white">
              Contact Me.
            </h1>
            <p className="text-[15px] text-zinc-400 leading-[1.75] max-w-[48ch]">
              I’m a 3D artist, technical artist, miniature sculptor, and prop fabricator based in Dublin, Ireland (trained in Visual Media at Ballyfermot College of Further Education). Available for studio roles, freelance 3D pipelines, custom 3D-printed props, and creative collaborations—and open to relocation.
            </p>
          </div>

          <div className="space-y-5 pt-6 border-t border-zinc-900">
            <div className="space-y-1.5">
              <p className="text-xs text-zinc-500">Location</p>
              <p className="text-sm font-medium text-zinc-200">{settings.location}</p>
            </div>

            {settings.phone && (
              <div className="space-y-1.5">
                <p className="text-xs text-zinc-500">Telephone</p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 font-mono text-sm text-white hover:text-red-500 transition-colors tabular-nums"
                  >
                    <Phone className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{settings.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(settings.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-400 border border-zinc-800 rounded hover:text-white hover:border-zinc-600 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-xs text-zinc-500">Email</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm text-white hover:text-red-500 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{settings.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(settings.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-400 border border-zinc-800 rounded hover:text-white hover:border-zinc-600 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <p className="text-xs text-zinc-500">Across the Web</p>
              <SocialRow socials={settings.socials} showLabels size="sm" />
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-zinc-900 bg-[#0A0A0C] p-6 sm:p-10">
            {status === 'sent' ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-400">
                  <Check className="w-4 h-4" />
                  <span>Email Sent</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Thanks, {name}. Your message is on its way.
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">
                  Your inquiry has been sent straight to{' '}
                  <span className="text-zinc-200 font-mono">{settings.email}</span>. I’ll reply directly to{' '}
                  <span className="text-zinc-200 font-mono">{email}</span> as soon as possible.
                </p>

                <div className="rounded-lg border border-zinc-900 bg-[#050505] p-5 space-y-2 text-xs text-zinc-400">
                  <p>
                    <span className="text-zinc-500">Discipline:</span>{' '}
                    <span className="text-zinc-200">{service}</span>
                  </p>
                  {timeline && (
                    <p>
                      <span className="text-zinc-500">Timeline:</span>{' '}
                      <span className="text-zinc-200">{timeline}</span>
                    </p>
                  )}
                  <p className="pt-2 whitespace-pre-line text-zinc-300">{message}</p>
                </div>

                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-3 text-sm font-medium rounded-md border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : status === 'fallback' ? (
              <div className="space-y-6 py-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-400">
                  <Mail className="w-4 h-4" />
                  <span>Alternate Send Options</span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Your message is ready to send.
                </h2>
                <p className="text-sm text-zinc-400 leading-relaxed max-w-lg">
                  {statusNote} You can send it right now with your email app or copy the formatted message below.
                </p>

                <div className="rounded-lg border border-zinc-900 bg-[#050505] p-5 space-y-2 text-xs text-zinc-400">
                  <p>
                    <span className="text-zinc-500">To:</span>{' '}
                    <span className="text-zinc-200 font-mono">{settings.email}</span>
                  </p>
                  <p>
                    <span className="text-zinc-500">Discipline:</span>{' '}
                    <span className="text-zinc-200">{service}</span>
                  </p>
                  {timeline && (
                    <p>
                      <span className="text-zinc-500">Timeline:</span>{' '}
                      <span className="text-zinc-200">{timeline}</span>
                    </p>
                  )}
                  <p className="pt-2 whitespace-pre-line text-zinc-300">{message}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(buildInquirySummary(), 'summary')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-md border border-zinc-800 bg-[#050505] text-zinc-200 hover:border-zinc-600 hover:text-white cursor-pointer"
                  >
                    {copiedField === 'summary' ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copiedField === 'summary' ? 'Message Copied' : 'Copy Message'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-4 py-3 text-sm font-medium rounded-md border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Back to Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Hidden spam honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this blank</label>
                  <input
                    id="contact-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#050505] border border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-400">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#050505] border border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-medium text-zinc-400">Inquiry Topic</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SERVICE_OPTIONS.map((opt) => {
                      const active = service === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setService(opt)}
                          className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                            active
                              ? 'border-red-600 bg-red-600/10 text-white'
                              : 'border-zinc-800 bg-[#050505] text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-timeline" className="block text-xs font-medium text-zinc-400">
                    Timeline or Subject (Optional)
                  </label>
                  <input
                    id="contact-timeline"
                    type="text"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    placeholder="e.g. Studio role, custom prop brief, 3D print commission"
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#050505] border border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your question, project, or collaboration..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#050505] border border-zinc-800 text-white placeholder:text-zinc-600 focus:border-zinc-500 focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-red-400">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md bg-red-600 text-white hover:bg-red-500 disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {status === 'sending' ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span>{status === 'sending' ? 'Sending...' : 'Send Email'}</span>
                  </button>
                  <span className="text-xs text-zinc-500">
                    Sends directly to {settings.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
