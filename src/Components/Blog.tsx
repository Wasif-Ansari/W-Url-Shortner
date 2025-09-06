import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Link } from 'react-router-dom';
import { blogs } from './blogs';

const Blog: React.FC = () => {
    const [query, setQuery] = React.useState('');
    const [category, setCategory] = React.useState<string>('All');
    const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category)))];

    const filtered = blogs.filter(b => {
        const matchesCat = category === 'All' || b.category === category;
        const q = query.toLowerCase();
        const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.content.toLowerCase().includes(q);
        return matchesCat && matchesQuery;
    });

    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white">
            <Header />
            <main className="flex-1">
                {/* Hero / Intro */}
                <section className="relative overflow-hidden border-b border-white/10">
                    <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_20%_30%,#ffffff33,transparent_70%)]" />
                    <div className="container mx-auto px-6 py-16 md:py-24 relative">
                        <div className="max-w-4xl mx-auto text-center">
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Insights & Perspectives</h1>
                            <p className="text-lg md:text-xl text-white/85 leading-relaxed">Exploring the future of software, infrastructure, and the tools shaping digital experiences.</p>
                        </div>
                        <div className="mt-10 max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
                            <input
                                type="text"
                                placeholder="Search articles..."
                                value={query}
                                onChange={e => setQuery(e.target.value)}
                                className="flex-1 rounded-lg bg-white/10 backdrop-blur border border-white/20 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-300 placeholder:text-white/60"
                            />
                                            <select
                                                value={category}
                                                onChange={e => setCategory(e.target.value)}
                                                className="rounded-lg bg-white text-black border border-white/30 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-300"
                                            >
                                {categories.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>
                </section>

                {/* Results Count */}
                <section className="container mx-auto px-6 pt-8">
                    <div className="flex items-center justify-between text-xs uppercase tracking-wider text-white/70 border-b border-white/10 pb-3">
                        <span>{filtered.length} Article{filtered.length !== 1 && 's'}</span>
                        <span className="hidden sm:inline">Category: {category}</span>
                    </div>
                </section>

                {/* Grid */}
                <section className="container mx-auto px-6 py-12">
                    {filtered.length === 0 && (
                        <div className="text-center py-20 text-white/70">No articles match your search.</div>
                    )}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
                        {filtered.map(post => (
                            <Link
                                key={post.id}
                                to={`/blog/${post.id}`}
                                className="group relative rounded-2xl overflow-hidden bg-cyan-900/40 border border-white/10 hover:border-cyan-300/40 transition shadow-lg hover:shadow-cyan-900/40 flex flex-col"
                            >
                                <div className="relative h-44 w-full overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-70 group-hover:opacity-60" />
                                    <span className="absolute top-3 left-3 bg-black/60 backdrop-blur text-[10px] uppercase tracking-wide px-2 py-1 rounded-md font-medium">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="flex-1 flex flex-col p-5">
                                    <h2 className="text-base font-semibold leading-snug mb-2 line-clamp-2 group-hover:text-cyan-200 transition">{post.title}</h2>
                                    <p className="text-xs text-white/70 line-clamp-4 leading-relaxed mb-4">{post.content.replace(/\n+/g,' ').slice(0,180)}...</p>
                                    <span className="mt-auto inline-flex items-center gap-1 text-cyan-300 text-xs font-medium group-hover:gap-2 transition-all">
                                        Read More
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M13.5 4.5 21 12l-7.5 7.5m6-7.5H3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                    </span>
                                </div>
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-cyan-300/10 to-transparent pointer-events-none transition" />
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Blog;
