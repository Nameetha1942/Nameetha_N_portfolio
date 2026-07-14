import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, AlertTriangle, CheckCircle } from 'lucide-react';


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
    if (!validate()) return;
    
    setLoading(true);
    
    fetch("https://formsubmit.co/ajax/nameethanagesh@gmail.com", {
      method: "POST",
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message
      })
    })
    .then(response => response.json())
    .then(data => {
      setLoading(false);
      if (data.success === "true" || data.success === true) {
        setSuccess(true);
        setForm({ name: '', email: '', subject: '', message: '' });
        setErrors({});
      } else {
        setErrors({ submit: "Failed to send email. Please try again." });
      }
    })
    .catch(() => {
      setLoading(false);
      setErrors({ submit: "Network error. Please check your connection and try again." });
    });
  };

  return (
    <section id="contact" className="py-24 border-t border-slate-200/50 dark:border-navy-900/50 bg-slate-50/20 dark:bg-navy-950/20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-sm font-mono text-electric tracking-widest uppercase">05. Connection</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 text-navy-950 dark:text-white">
            Get In Touch
          </h2>
          <div className="w-12 h-1 bg-electric rounded mt-3"></div>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Links & Bio */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl font-bold text-navy-950 dark:text-slate-100">
              Let's Build Something Great
            </h3>
            <p className="text-slate-655 dark:text-slate-402 leading-relaxed font-light mb-4">
              I'm open to Software Developer, Full-Stack Developer, Data Analyst, and IT roles. If you have an opportunity, or want to discuss a project in more detail, feel free to reach out.
            </p>

            {/* Connection Items */}
            <div className="flex flex-col gap-5">
              <a 
                href="mailto:nameethanagesh@gmail.com" 
                className="flex items-center gap-4 group p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-slate-50/30 dark:bg-navy-900/30 hover:border-electric/30 hover:shadow-md transition-all duration-300"
              >
                <div className="p-3 bg-electric/10 rounded-lg text-electric group-hover:scale-110 transition-transform">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-550 block">Email Address</span>
                  <strong className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors group-hover:text-electric">
                    nameethanagesh@gmail.com
                  </strong>
                </div>
              </a>

              <a 
                href="https://linkedin.com/in/nameetha-nagesh-4aa840336" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-4 group p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-slate-50/30 dark:bg-navy-900/30 hover:border-electric/30 hover:shadow-md transition-all duration-300"
              >
                <div className="p-3 bg-electric/10 rounded-lg text-electric group-hover:scale-110 transition-transform">
                  <LinkedinIcon />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-550 block">LinkedIn Profile</span>
                  <strong className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors group-hover:text-electric">
                    linkedin.com/in/nameetha-nagesh
                  </strong>
                </div>
              </a>

              <a 
                href="https://github.com/Nameetha1942" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-4 group p-4 rounded-xl border border-slate-200 dark:border-navy-800 bg-slate-50/30 dark:bg-navy-900/30 hover:border-electric/30 hover:shadow-md transition-all duration-300"
              >
                <div className="p-3 bg-electric/10 rounded-lg text-electric group-hover:scale-110 transition-transform">
                  <GithubIcon />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-400 dark:text-slate-550 block">GitHub Profile</span>
                  <strong className="text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors group-hover:text-electric">
                    github.com/Nameetha1942
                  </strong>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 relative p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-navy-800 bg-white dark:bg-navy-900 shadow-lg overflow-hidden">
            <AnimatePresence mode="wait">
              {!success ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Name</label>
                      <input 
                        type="text" 
                        id="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        onBlur={() => handleBlur('name')}
                        placeholder="John Doe"
                        className={`w-full px-4 py-3 rounded-lg border bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric ${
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
                      <label htmlFor="email" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Email</label>
                      <input 
                        type="email" 
                        id="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        onBlur={() => handleBlur('email')}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-3 rounded-lg border bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric ${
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
                    <label htmlFor="subject" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Subject</label>
                    <input 
                      type="text" 
                      id="subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      onBlur={() => handleBlur('subject')}
                      placeholder="Job opportunity / Consultation"
                      className={`w-full px-4 py-3 rounded-lg border bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric ${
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
                    <label htmlFor="message" className="text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Message</label>
                    <textarea 
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      onBlur={() => handleBlur('message')}
                      placeholder="Tell me about your team or project requirements..."
                      className={`w-full px-4 py-3 rounded-lg border bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-100 outline-none text-sm transition-all focus:border-electric ${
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
                    className="w-full mt-2 py-3.5 bg-electric hover:bg-electric-hover disabled:bg-slate-200 dark:disabled:bg-navy-800 text-navy-950 hover:text-navy-950 disabled:text-slate-400 dark:disabled:text-slate-500 font-medium rounded-lg flex items-center justify-center gap-2 transition-all duration-300 shadow-md group transform active:scale-98"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-navy-950 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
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
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6">
                    <CheckCircle size={36} />
                  </div>
                  <h3 className="font-bold text-2xl mb-3 text-slate-900 dark:text-slate-100">Message Sent!</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm mb-8 leading-relaxed">
                    Thank you for reaching out. Your inquiry has been simulated successfully and I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 border border-slate-200 dark:border-navy-800 text-sm font-medium rounded-lg text-slate-600 dark:text-slate-300 hover:text-navy-950 dark:hover:text-white transition-colors"
                  >
                    Send another message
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
