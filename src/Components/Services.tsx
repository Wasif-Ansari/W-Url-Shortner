import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface Tool {
  name: string;
  url: string;
  tagline: string;
  description: string;
  category: string;
  accent: string; // tailwind gradient color piece
}

// Curated from provided URLs (lightly summarized)
const tools: Tool[] = [
  {
    name: 'SkillSteps',
    url: 'https://skillsteps.vercel.app/',
    tagline: 'AI-Powered Learning Paths',
    description: 'Generate personalized skill roadmaps with time estimates and adaptive sequencing to accelerate your learning journey.',
    category: 'AI Learning',
    accent: 'from-emerald-400/30 to-emerald-300/10'
  },
  {
    name: 'HackerTrace',
    url: 'https://hackertrace.vercel.app/',
    tagline: 'Cinematic Network Terminal',
    description: 'Trace routes across the globe with neon terminal visuals, glitch typing, and collaborative real-time tracing (coming soon).',
    category: 'Networking',
    accent: 'from-fuchsia-400/30 to-fuchsia-300/10'
  },
  {
    name: 'BodyTune',
    url: 'https://bodytune.vercel.app/',
    tagline: 'AI Health Analysis Studio',
    description: 'Upload a photo + metrics for instant AI body composition insight, risk assessment, and personalized wellness recommendations.',
    category: 'Health AI',
    accent: 'from-cyan-400/30 to-sky-300/10'
  },
  {
    name: 'HostClip',
    url: 'https://hostclip.vercel.app/',
    tagline: 'Cloud Clipboard & Assets',
    description: 'Store, sync, and share clipboard content and images securely with QR code access and multi-device continuity.',
    category: 'Productivity',
    accent: 'from-amber-400/30 to-amber-300/10'
  },
  {
    name: 'Outfit & Hairstyle AI',
    url: 'https://outfit-hairstyle.vercel.app/',
    tagline: 'Personal Style Intelligence',
    description: 'Rate outfits, match hairstyles to face shape, and get AI-driven style feedback for daily improvement.',
    category: 'Lifestyle AI',
    accent: 'from-rose-400/30 to-rose-300/10'
  },
  {
    name: 'MoviePlex',
    url: 'https://w-movieplex.vercel.app/',
    tagline: 'Movie & TV Explorer',
    description: 'Discover trending, popular, and top-rated films and shows with a sleek, content-forward browsing interface.',
    category: 'Entertainment',
    accent: 'from-indigo-400/30 to-indigo-300/10'
  },
  {
    name: 'TechnoBlogging',
    url: 'https://technoblogging.vercel.app/',
    tagline: 'Futuristic Tech Insights',
    description: 'Curated articles exploring innovation, startups, engineering culture, and emerging digital ecosystems.',
    category: 'Publishing',
    accent: 'from-teal-400/30 to-teal-300/10'
  }
];

const Services: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_40%,#ffffff33,transparent_70%)]" />
          <div className="container mx-auto px-6 pt-20 pb-16 md:pt-24 md:pb-20 relative text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Our Products & Platforms</h1>
            <p className="max-w-3xl mx-auto text-white/80 text-lg">A growing ecosystem of AI-powered tools, productivity platforms, and immersive experiences crafted for learning, creativity, health, and exploration.</p>
          </div>
        </section>

        {/* Tools Grid */}
        <section className="container mx-auto px-6 pb-24 max-w-7xl">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <h2 className="text-xl font-semibold tracking-tight">Featured Platforms</h2>
            <div className="text-xs uppercase tracking-wider bg-white/10 border border-white/10 px-3 py-1 rounded-full text-white/70">{tools.length} Tools</div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
            {tools.map(t => (
              <a
                key={t.name}
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative rounded-2xl p-[1px] bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 transition shadow-lg shadow-cyan-900/30"
              >
                <div className={`relative h-full flex flex-col rounded-2xl overflow-hidden bg-gradient-to-br ${t.accent} backdrop-blur border border-white/10`}>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_30%_40%,rgba(255,255,255,0.25),transparent_70%)]" />
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <h3 className="text-base font-semibold leading-snug tracking-tight group-hover:text-white line-clamp-2">{t.name}</h3>
                      <span className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-md bg-black/30 border border-white/10 text-white/70 group-hover:text-white/90">{t.category}</span>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed line-clamp-4 mb-4">{t.description}</p>
                    <span className="mt-auto inline-flex items-center gap-1 text-xs font-medium text-cyan-200 group-hover:text-white transition">
                      Visit <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-3.5 h-3.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5H21m0 0v7.5m0-7.5L10.5 15"/></svg>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 pb-28 max-w-4xl text-center">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-600/30 via-cyan-500/20 to-sky-500/20 border border-white/10 p-10 md:p-14 backdrop-blur shadow-xl shadow-cyan-900/40">
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_70%_30%,#ffffff22,transparent_60%)]" />
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4">Building the Next Wave</h2>
            <p className="text-white/75 max-w-2xl mx-auto mb-8 text-sm md:text-base">We continually prototype tools that compress time, unlock creativity, and make complex systems more intuitive. Have an idea or want to collaborate?</p>
            <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm tracking-wide bg-gradient-to-r from-cyan-400 via-cyan-300 to-sky-300 text-slate-900 hover:from-cyan-300 hover:via-cyan-200 hover:to-sky-200 transition shadow shadow-cyan-900/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-cyan-300 ring-offset-cyan-800">
              Contact Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;
