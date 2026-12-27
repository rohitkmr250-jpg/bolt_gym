import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { GYM } from '@/data/content';

type FormState = { name: string; email: string; phone: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;
type Status = 'idle' | 'loading' | 'success' | 'error';

const INITIAL: FormState = { name: '', email: '', phone: '', message: '' };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[\d\s+()-]{7,20}$/;

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMsg, setServerMsg] = useState('');

  const validate = (data: FormState): Errors => {
    const e: Errors = {};
    if (!data.name.trim()) e.name = 'Please enter your name.';
    if (!data.email.trim()) e.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(data.email)) e.email = 'Please enter a valid email address.';
    if (!data.phone.trim()) e.phone = 'Please enter your phone number.';
    else if (!PHONE_RE.test(data.phone)) e.phone = 'Please enter a valid phone number.';
    if (!data.message.trim()) e.message = 'Please tell us how we can help.';
    else if (data.message.trim().length < 10) e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('loading');
    setServerMsg('');

    try {
      const { error } = await supabase.from('contact_enquiries').insert({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
      });

      if (error) throw error;

      setStatus('success');
      setServerMsg("Thanks! Your enquiry has been received — we'll be in touch within 24 hours.");
      setForm(INITIAL);
    } catch (err) {
      setStatus('error');
      setServerMsg(
        err instanceof Error ? err.message : 'Something went wrong. Please try again or call us.'
      );
    }
  };

  const inputBase =
    'w-full rounded-xl border bg-ink-800 px-4 py-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:outline-none focus:ring-2 focus:ring-neon focus:ring-offset-2 focus:ring-offset-ink-900';
  const fieldBorder = (field: keyof FormState) =>
    errors[field] ? 'border-red-500/60' : 'border-white/10 hover:border-white/20';

  return (
    <section id="contact" className="relative bg-ink-900 py-24 sm:py-32">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label justify-center">Get In Touch</span>
          <h2 className="section-title">
            Start Your <span className="text-neon">Journey</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-400">
            Questions about membership, training, or a free trial? Drop us a message and
            our team will reach out within 24 hours.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="reveal space-y-5 lg:col-span-2">
            <ContactRow icon={MapPin} label="Visit Us" value={GYM.address} />
            <ContactRow icon={Phone} label="Call Us" value={GYM.phone} href={`tel:${GYM.phone.replace(/\s/g, '')}`} />
            <ContactRow icon={Mail} label="Email Us" value={GYM.email} href={`mailto:${GYM.email}`} />

            <div className="rounded-2xl border border-white/5 bg-ink-800 p-5">
              <div className="flex items-center gap-2.5 text-neon">
                <Clock className="h-5 w-5" />
                <h3 className="text-sm font-bold uppercase tracking-wider">Opening Hours</h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {GYM.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-sm">
                    <span className="text-neutral-400">{h.day}</span>
                    <span className="font-semibold text-white">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://wa.me/${GYM.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat on WhatsApp
            </a>

            <div className="overflow-hidden rounded-2xl border border-white/5">
              <iframe
                title="IRONFORGE location map"
                src="https://www.google.com/maps?q=40.7128,-74.0060&z=14&output=embed"
                className="h-56 w-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="reveal rounded-3xl border border-white/5 bg-ink-800 p-6 sm:p-8 lg:col-span-3 [transition-delay:120ms]"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="John Doe"
                  className={`${inputBase} ${fieldBorder('name')}`}
                  aria-invalid={!!errors.name}
                />
              </Field>
              <Field label="Email" error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="john@email.com"
                  className={`${inputBase} ${fieldBorder('email')}`}
                  aria-invalid={!!errors.email}
                />
              </Field>
              <Field label="Phone" error={errors.phone} className="sm:col-span-2">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="+1 (555) 000-0000"
                  className={`${inputBase} ${fieldBorder('phone')}`}
                  aria-invalid={!!errors.phone}
                />
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2">
                <textarea
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us about your fitness goals..."
                  rows={5}
                  className={`${inputBase} ${fieldBorder('message')} resize-none`}
                  aria-invalid={!!errors.message}
                />
              </Field>
            </div>

            {status === 'success' && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-neon/30 bg-neon/10 p-4 text-sm text-neon">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{serverMsg}</p>
              </div>
            )}
            {status === 'error' && (
              <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <p>{serverMsg}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-white/5 bg-ink-800 p-5 transition-colors hover:border-neon/30">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neon/10 text-neon">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-neutral-400">{label}</p>
        <p className="mt-1 text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}

function Field({
  label,
  error,
  children,
  className = '',
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-300">
        {label}
      </label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}
