import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, AlertTriangle, CheckCircle, MessageSquare, Terminal as TerminalIcon } from 'lucide-react';
import TiltCard from './TiltCard';
import CyberTerminal from './CyberTerminal';
import { sounds } from '../utils/soundEffects';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: any = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!form.subject.trim()) newErrors.subject = 'Subject is required';
    if (!form.message.trim() || form.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: string) => {
    const newErrors = { ...errors };
    if (field === 'name') {
      if (!form.name.trim()) newErrors.name = 'Name is required';
      else delete newErrors.name;
    }
    if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!form.email.trim()) newErrors.email = 'Email is required';
      else if (!emailRegex.test(form.email)) newErrors.email = 'Invalid email format';
      else delete newErrors.email;
    }
    if (field === 'subject') {
      if (!form.subject.trim()) newErrors.subject = 'Subject is required';
      else delete newErrors.subject;
    }
    if (field === 'message') {
      if (!form.message.trim() || form.message.length < 10) newErrors.message = 'Must be 10+ characters';
      else delete newErrors.message;
    }
    setErrors(newErrors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      sounds.playLaser();
      return;
    }

    sounds.playLaser();
    setLoading(true);

    fetch('https://formsubmit.co/ajax/nameethanagesh@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        setLoading(false);
        if (data.success === 'true' || data.success === true) {
          sounds.playChime();
          setSuccess(true);
          setForm({ name: '', email: '', subject: '', message: '' });
          setErrors({});
        } else {
          setErrors({ submit: 'Failed to send message. Please try directly at nameethanagesh@gmail.com.' });
        }
      })
      .catch(() => {
        setLoading(false);
        setErrors({ submit: 'Network error. Please try reaching out directly via email.' });
      });
  };

  return (
    <section id="contact" className="py-28 border-t border-slate-200/50 dark:border-navy-900/50 relative overflow-hidden">
      {/* Background Cyber Lights */}
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-purple-500/5 rounded-full filter blur-[120px] -z-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">05. Connection Hub</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3 mx-auto md:mx-0" />
        </div>

        {/* Interactive Terminal Section */}
        <div id="terminal" className="mb-16">
          <div className="flex items-center gap-2 mb-3">
            <TerminalIcon size={16} className="text-electric" />
            <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Interactive Developer Console
            </span>
          </div>
          <CyberTerminal />
        </div>

        {/* Split Grid: Direct Connect & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Connect Links */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-navy-950 dark:text-white">
              Let's Build Something Impactful
            </h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-light text-sm sm:text-base">
              I am actively interviewing and open for full-time opportunities in <strong className="text-electric">Software Development</strong>, <strong className="text-electric">Full-Stack Engineering</strong>, and <strong className="text-electric">Data Analysis</strong>. Reach out for opportunities or project inquiries!
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <TiltCard
                maxTilt={6}
                className="p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md hover:border-electric/40"
              >
                <a
                  href="mailto:nameethanagesh@gmail.com"
                  onClick={() => sounds.playClick()}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-electric/10 rounded-lg text-electric">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">Direct Email</span>
                    <strong className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-electric transition-colors">
                      nameethanagesh@gmail.com
                    </strong>
                  </div>
                </a>
              </TiltCard>

              <TiltCard
                maxTilt={6}
                className="p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md hover:border-electric/40"
              >
                <a
                  href="https://linkedin.com/in/nameetha-nagesh-4aa840336"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playClick()}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-electric/10 rounded-lg text-electric">
                    <LinkedinIcon />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">LinkedIn Network</span>
                    <strong className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-electric transition-colors">
                      linkedin.com/in/nameetha-nagesh
                    </strong>
                  </div>
                </a>
              </TiltCard>

              <TiltCard
                maxTilt={6}
                className="p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-white/70 dark:bg-navy-900/60 backdrop-blur-md hover:border-electric/40"
              >
                <a
                  href="https://github.com/Nameetha1942"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => sounds.playClick()}
                  className="flex items-center gap-4"
                >
                  <div className="p-3 bg-electric/10 rounded-lg text-electric">
                    <GithubIcon />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block">GitHub Repositories</span>
                    <strong className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-electric transition-colors">
                      github.com/Nameetha1942
                    </strong>
                  </div>
                </a>
              </TiltCard>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 relative p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white/80 dark:bg-navy-900/70 backdrop-blur-xl shadow-xl overflow-hidden">
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <MessageSquare size={16} className="text-electric" />
                    <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400">
                      Send Direct Message
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onBlur={() => handleBlur('name')}
                        placeholder="Sarah Connor"
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/80 dark:bg-navy-950/80 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric focus:shadow-[0_0_12px_rgba(0,210,255,0.2)] ${
                          errors.name ? 'border-red-500 bg-red-500/5' : 'border-slate-200 dark:border-navy-800'
                        }`}
                      />
                      {errors.name && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                          <AlertTriangle size={12} /> {errors.name}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onBlur={() => handleBlur('email')}
                        placeholder="sarah@example.com"
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/80 dark:bg-navy-950/80 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric focus:shadow-[0_0_12px_rgba(0,210,255,0.2)] ${
                          errors.email ? 'border-red-500 bg-red-500/5' : 'border-slate-200 dark:border-navy-800'
                        }`}
                      />
                      {errors.email && (
                        <span className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                          <AlertTriangle size={12} /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      onBlur={() => handleBlur('subject')}
                      placeholder="Opportunity / Technical Collaboration"
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/80 dark:bg-navy-950/80 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric focus:shadow-[0_0_12px_rgba(0,210,255,0.2)] ${
                        errors.subject ? 'border-red-500 bg-red-500/5' : 'border-slate-200 dark:border-navy-800'
                      }`}
                    />
                    {errors.subject && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertTriangle size={12} /> {errors.subject}
                      </span>
                    )}
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onBlur={() => handleBlur('message')}
                      placeholder="Hello Nameetha, we'd love to invite you to discuss our full-stack / data analyst opening..."
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/80 dark:bg-navy-950/80 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric focus:shadow-[0_0_12px_rgba(0,210,255,0.2)] ${
                        errors.message ? 'border-red-500 bg-red-500/5' : 'border-slate-200 dark:border-navy-800'
                      }`}
                    />
                    {errors.message && (
                      <span className="text-xs text-red-500 flex items-center gap-1 mt-1 font-medium">
                        <AlertTriangle size={12} /> {errors.message}
                      </span>
                    )}
                  </div>

                  {errors.submit && (
                    <div className="p-3.5 rounded-lg border border-red-500 bg-red-500/5 text-xs text-red-500 flex items-center gap-2 font-medium">
                      <AlertTriangle size={14} className="flex-shrink-0" />
                      <span>{errors.submit}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    onMouseEnter={() => sounds.playHover()}
                    className="w-full mt-2 py-4 bg-electric hover:bg-electric-hover disabled:bg-slate-300 dark:disabled:bg-navy-800 text-navy-950 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_4px_25px_rgba(0,210,255,0.3)] hover:shadow-[0_4px_35px_rgba(0,210,255,0.5)] group transform active:scale-98"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-navy-950 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Transmit Message</span>
                        <Send size={16} className="group-hover:translate-x-1.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="font-extrabold text-2xl mb-3 text-slate-900 dark:text-white">
                    Transmission Sent!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mb-8 leading-relaxed">
                    Thank you for reaching out. Your message has been safely delivered and I will respond to your email shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      sounds.playClick();
                    }}
                    className="px-6 py-2.5 border border-slate-300 dark:border-navy-800 text-sm font-medium rounded-xl text-slate-700 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white hover:border-electric transition-colors"
                  >
                    Send another transmission
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
