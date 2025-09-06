import * as React from 'react';
import Header from './Header';
import Footer from './Footer';

// Utility / sub components
const Counter: React.FC<{ target: number; suffix?: string; duration?: number }> = ({ target, suffix = '', duration = 1200 }) => {
	const [value, setValue] = React.useState(0);
	React.useEffect(() => {
		let start: number | null = null;
		const step = (ts: number) => {
			if (start === null) start = ts;
			const progress = Math.min(1, (ts - start) / duration);
			const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
			setValue(Math.floor(eased * target));
			if (progress < 1) requestAnimationFrame(step);
		};
		requestAnimationFrame(step);
	}, [target, duration]);
	return <span>{value.toLocaleString()}{suffix || (target >= 1000 ? '+' : '')}</span>;
};

interface FAQItemProps { q: string; a: string; }
const FAQItem: React.FC<FAQItemProps> = ({ q, a }) => {
	const [open, setOpen] = React.useState(false);
	return (
		<div className="border border-white/15 rounded-lg overflow-hidden bg-cyan-800/30 backdrop-blur">
			<button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between px-4 py-3 text-left font-medium">
				<span>{q}</span>
				<span className={`transition-transform ${open ? 'rotate-45' : ''}`}>+</span>
			</button>
			{open && <div className="px-5 pb-4 text-sm text-white/80 leading-relaxed">{a}</div>}
		</div>
	);
};

const SectionTitle: React.FC<{children: React.ReactNode; eyebrow?: string; center?: boolean}> = ({children, eyebrow, center}) => (
	<div className={`mb-10 ${center ? 'text-center' : ''}`}> 
		{eyebrow && <div className="text-xs tracking-widest uppercase font-semibold text-cyan-200/70 mb-2">{eyebrow}</div>}
		<h2 className="text-3xl md:text-4xl font-bold tracking-tight">{children}</h2>
	</div>
);

const About: React.FC = () => {
	const stats = [
		{ label: 'Links Shortened', value: 10432 },
		{ label: 'Avg. API Latency (ms)', value: 118 },
		{ label: 'Uptime %', value: 99, suffix: '.9%' },
		{ label: 'Active Users', value: 2140 },
	];
	const milestones = [
		{ year: '2024 Q4', title: 'Concept & Prototype', desc: 'Initial architecture & core shortening engine established.' },
		{ year: '2025 Q1', title: 'Public Beta', desc: 'Launched minimal product & gathered first 200 users.' },
		{ year: '2025 Q2', title: 'Scalability Upgrade', desc: 'Optimized redirect latency & added basic analytics.' },
		{ year: '2025 Q3', title: 'Insight Roadmap', desc: 'Planning advanced tracking & team workspaces.' },
	];
	const faqs = [
		{ q: 'Is the service free?', a: 'Yes, core shortening is free. Future pro tiers may add analytics and custom domains.' },
		{ q: 'Do links expire?', a: 'Currently no. We may add optional expiry controls later.' },
		{ q: 'How reliable is tracking?', a: 'Redirect-level counting; minor variance (<2%) possible.' },
		{ q: 'Custom domains?', a: 'Planned—brandable domains coming soon.' },
	];
	const team = [
		{ name: 'Wasif Ansari', role: 'Founder & Engineer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wasif' },
		{ name: 'You?', role: 'Early Collaborator', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Future' },
	];

	return (
		<div className="bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white flex flex-col min-h-screen">
			<Header />
			<main className="flex-1">
				{/* Hero */}
				<section className="relative overflow-hidden">
					<div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_40%,#ffffff33,transparent_70%)]" />
						<div className="container mx-auto px-6 py-20 lg:py-28 relative">
							<div className="max-w-5xl mx-auto text-center">
								<p className="text-cyan-200 font-medium tracking-wide mb-4">Built for speed • Designed for scale</p>
								<h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
									Short Links. <span className="text-cyan-200">Bigger Impact.</span>
								</h1>
								<p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
									W URL Shortner turns long, noisy URLs into concise, reliable, and insight-ready links—helping teams communicate cleaner and move faster.
								</p>
								<div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
									<a href="/" className="bg-black/80 hover:bg-black text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-black/30 transition">Start Shortening</a>
									<a href="#mission" className="backdrop-blur bg-white/10 hover:bg-white/20 px-8 py-3 rounded-lg font-semibold transition">Learn More</a>
								</div>
							</div>
						</div>
				</section>

				{/* Mission & Vision */}
				<section id="mission" className="relative border-t border-white/10 bg-cyan-900/30">
					<div className="container mx-auto px-6 py-16 grid lg:grid-cols-2 gap-14 items-start">
						<div>
							<SectionTitle eyebrow="Purpose">Our Mission</SectionTitle>
							<p className="text-white/85 leading-relaxed text-lg mb-5">To simplify link management and empower creators & organizations with tools that make every click meaningful—prioritizing performance, transparency and developer ergonomics.</p>
							<p className="text-white/70 leading-relaxed text-sm">We believe infrastructure-level simplicity unlocks creativity. By abstracting friction, we enable sharper communication and measurable outcomes.</p>
						</div>
						<div>
							<SectionTitle eyebrow="Direction">Our Vision</SectionTitle>
							<p className="text-white/85 leading-relaxed text-lg mb-5">Become the trusted intelligence layer for link routing—where every redirect is secure, contextual, fast, and insight-enriched.</p>
							<ul className="space-y-3 text-white/80 text-sm list-disc list-inside">
								<li>Privacy‑aware analytics</li>
								<li>Resilient global edge redirection</li>
								<li>Automation & smart tagging</li>
								<li>Team collaboration & governance</li>
							</ul>
						</div>
					</div>
				</section>

				{/* Values */}
				<section className="container mx-auto px-6 py-20">
					<SectionTitle center eyebrow="What Guides Us">Core Values</SectionTitle>
					<div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8">
						{[
							{ title: 'Simplicity', desc: 'We reduce cognitive load—clarity over clutter.' },
							{ title: 'Reliability', desc: 'Every redirect should feel instant & certain.' },
							{ title: 'Security', desc: 'Integrity & trust inside every link transition.' },
							{ title: 'Iteration', desc: 'Constant refinement grounded in real usage.' },
						].map(v => (
							<div key={v.title} className="group relative rounded-xl bg-cyan-800/40 border border-white/10 px-6 py-7 overflow-hidden">
								<div className="absolute inset-px opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-white/10 to-transparent rounded-[11px]" />
								<div className="relative">
									<h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
										<span className="w-2 h-2 rounded-full bg-cyan-300 animate-pulse" />{v.title}
									</h3>
									<p className="text-sm text-white/75 leading-relaxed">{v.desc}</p>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* Animated Stats */}
				<section className="bg-cyan-950/40 border-y border-white/10">
					<div className="container mx-auto px-6 py-16">
						<SectionTitle center eyebrow="Momentum">At a Glance</SectionTitle>
						<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
							{stats.map(s => (
								<div key={s.label} className="relative p-6 rounded-xl border border-white/10 bg-cyan-800/30 backdrop-blur text-center">
									<div className="text-3xl font-extrabold tracking-tight mb-1">
										<Counter target={s.value} suffix={s.suffix || ''} />
									</div>
									<div className="text-[11px] uppercase tracking-wider text-white/60 font-medium">{s.label}</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* How It Works */}
				<section className="container mx-auto px-6 py-20">
					<SectionTitle center eyebrow="Flow">How It Works</SectionTitle>
					<div className="grid md:grid-cols-4 gap-6">
						{[
							{ step: '01', title: 'Paste', desc: 'Drop in any valid long URL.' },
							{ step: '02', title: 'Shorten', desc: 'A unique, optimized redirect slug is generated.' },
							{ step: '03', title: 'Share', desc: 'Use across channels, campaigns & QR codes.' },
							{ step: '04', title: 'Track (soon)', desc: 'View engagement & performance metrics.' },
						].map(card => (
							<div key={card.step} className="relative rounded-xl p-6 bg-cyan-800/40 border border-white/10 flex flex-col">
								<div className="text-cyan-300 text-xs font-mono mb-2">{card.step}</div>
								<h3 className="text-lg font-semibold mb-2">{card.title}</h3>
								<p className="text-white/75 text-sm leading-relaxed flex-1">{card.desc}</p>
							</div>
						))}
					</div>
				</section>

				{/* Timeline */}
				<section className="bg-cyan-900/30 border-y border-white/10">
					<div className="container mx-auto px-6 py-20">
						<SectionTitle center eyebrow="Journey">Milestones</SectionTitle>
						<div className="relative max-w-4xl mx-auto before:content-[''] before:absolute before:left-4 md:before:left-1/2 before:top-0 before:bottom-0 before:w-[2px] before:bg-gradient-to-b before:from-cyan-400/60 before:to-transparent">
							<div className="space-y-14">
								{milestones.map((m, i) => (
									<div key={m.year} className={`relative md:w-1/2 ${i % 2 === 0 ? 'md:ml-auto md:pl-10' : 'md:pr-10 md:text-right'}`}>
										<div className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500/30 border border-cyan-300/40 flex items-center justify-center text-xs font-semibold backdrop-blur`}>{i+1}</div>
										<div className="mt-10 md:mt-0 bg-cyan-800/40 border border-white/10 rounded-xl p-5">
											<p className="text-cyan-200 text-xs font-semibold tracking-wide mb-1">{m.year}</p>
											<h3 className="font-semibold mb-2">{m.title}</h3>
											<p className="text-white/70 text-sm leading-relaxed">{m.desc}</p>
										</div>
									</div>
								))}
							</div>
						</div>
					</div>
				</section>

				{/* Team */}
				<section className="container mx-auto px-6 py-20">
					<SectionTitle center eyebrow="People">Team</SectionTitle>
					<div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
						{team.map(member => (
							<div key={member.name} className="group relative rounded-xl bg-cyan-800/40 border border-white/10 p-6 text-center">
								<img src={member.avatar} alt={member.name} className="w-20 h-20 mx-auto rounded-full ring-2 ring-cyan-300/40 mb-4 shadow-lg shadow-cyan-900/40" />
								<h3 className="font-semibold text-lg mb-1">{member.name}</h3>
								<p className="text-xs uppercase tracking-wide text-cyan-200/80 mb-3">{member.role}</p>
								<p className="text-[11px] text-white/60">Focused on shipping reliable link infrastructure.</p>
							</div>
						))}
					</div>
				</section>

				{/* FAQ */}
				<section className="bg-cyan-950/40 border-y border-white/10">
					<div className="container mx-auto px-6 py-20">
						<SectionTitle center eyebrow="Answers">FAQ</SectionTitle>
						<div className="max-w-3xl mx-auto space-y-4">
							{faqs.map(f => <FAQItem key={f.q} q={f.q} a={f.a} />)}
						</div>
					</div>
				</section>

				{/* CTA */}
				<section className="container mx-auto px-6 py-24 text-center">
					<h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">Ready to Shorten Smarter?</h2>
					<p className="text-white/80 mb-10 max-w-2xl mx-auto text-lg">Start creating reliable, trackable links in seconds. No clutter. No friction.</p>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<a href="/" className="bg-black/80 hover:bg-black text-white px-10 py-4 rounded-xl font-semibold shadow-lg shadow-black/30 transition">Get Started</a>
						<a href="#mission" className="backdrop-blur bg-white/10 hover:bg-white/20 px-10 py-4 rounded-xl font-semibold transition">Explore Mission</a>
					</div>
				</section>
			</main>
			<Footer />
		</div>
	);
};

export default About;
