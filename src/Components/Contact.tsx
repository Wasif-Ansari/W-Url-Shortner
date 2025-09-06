import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: ''
};

const Contact: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitting(true);
    // Simulate network request
    await new Promise(res => setTimeout(res, 1200));
    setSubmitting(false);
    setSent(true);
    setForm(initialState);
    setTimeout(() => setSent(false), 4000);
  };

  const inputClass = 'w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-cyan-300 focus:border-cyan-300 transition';

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_40%,#ffffff33,transparent_70%)]" />
          <div className="container mx-auto px-6 pt-20 pb-24 text-center relative">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Get in Touch</h1>
            <p className="max-w-2xl mx-auto text-white/80 text-lg">Questions, feedback, partnership ideas or just want to say hi? We'd love to hear from you. Fill out the form or use any channel below.</p>
          </div>
        </section>

        {/* Content Grid */}
        <section className="container mx-auto px-6 pb-24 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-1 space-y-8">
              <div className="p-6 rounded-2xl bg-cyan-900/40 border border-white/10 backdrop-blur shadow-lg shadow-cyan-900/40">
                <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
                <p className="text-white/70 text-sm leading-relaxed mb-6">Reach out directly through any of these channels. Our team typically responds within one business day.</p>
                <ul className="space-y-5 text-sm">
                  <li className="flex items-start gap-4">
                    <span className="p-2 rounded-md bg-cyan-400/10 text-cyan-200 border border-cyan-300/20">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                    </span>
                    <div>
                      <p className="font-medium">Email</p>
                      <a href="mailto:hello@wshort.ly" className="text-white/70 hover:text-cyan-200 transition">hello@wshort.ly</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="p-2 rounded-md bg-cyan-400/10 text-cyan-200 border border-cyan-300/20">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-.716c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.307 3.102A1.125 1.125 0 005.216 2.25H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                    </span>
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href="tel:+1234567890" className="text-white/70 hover:text-cyan-200 transition">+1 (234) 567-890</a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="p-2 rounded-md bg-cyan-400/10 text-cyan-200 border border-cyan-300/20">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                    </span>
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-white/70">Remote / Global</p>
                    </div>
                  </li>
                </ul>
                <div className="mt-8 grid grid-cols-3 gap-4">
                  {['Twitter','GitHub','LinkedIn'].map(s => (
                    <a key={s} href="#" className="text-xs text-center py-2 rounded-md bg-white/10 hover:bg-white/20 transition border border-white/10 hover:border-cyan-300/40">{s}</a>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-600/20 to-cyan-400/10 border border-white/10 backdrop-blur">
                <h3 className="font-semibold mb-3 text-sm uppercase tracking-wider text-cyan-200">Why Reach Out?</h3>
                <ul className="space-y-2 text-sm text-white/70">
                  <li>• Product support & onboarding</li>
                  <li>• Partnership & integration ideas</li>
                  <li>• Feedback & feature suggestions</li>
                  <li>• Speaking & media inquiries</li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6 p-8 rounded-3xl bg-cyan-900/40 border border-white/10 backdrop-blur shadow-lg shadow-cyan-900/40">
                <div className="md:col-span-2 -mt-2 mb-2">
                  <h2 className="text-2xl font-semibold tracking-tight">Send Us a Message</h2>
                  <p className="text-white/60 text-sm mt-1">We typically respond within 24 hours.</p>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-white/60 font-medium mb-1 block">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} className={inputClass} placeholder="Jane Doe" required />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-wider text-white/60 font-medium mb-1 block">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass} placeholder="you@example.com" required />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-white/60 font-medium mb-1 block">Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} className={inputClass} placeholder="How can we help?" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-xs uppercase tracking-wider text-white/60 font-medium mb-1 block">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={6} className={inputClass} placeholder="Tell us a bit more..." required />
                </div>

                <div className="md:col-span-2 flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="relative inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-sm tracking-wide bg-gradient-to-r from-cyan-400 via-cyan-300 to-sky-300 text-slate-900 hover:from-cyan-300 hover:via-cyan-200 hover:to-sky-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-300 disabled:opacity-60 disabled:cursor-not-allowed transition shadow shadow-cyan-900/40"
                  >
                    {submitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg>
                        Sending...
                      </span>
                    ) : 'Send Message'}
                  </button>
                  {sent && (
                    <div className="text-sm text-cyan-200 bg-cyan-400/10 border border-cyan-300/30 px-4 py-2 rounded-md">
                      Message sent! We'll get back to you shortly.
                    </div>
                  )}
                  <p className="text-[11px] text-white/40 leading-relaxed">By contacting us you agree to let us store and process your information for the purpose of responding. We will never sell your data.</p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
