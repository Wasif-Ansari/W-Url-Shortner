import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { blogs } from './blogs';
import Header from './Header';
import Footer from './Footer';

// Utility: estimate reading time (~200 wpm)
function estimateReadingTime(text: string) {
    const words = text.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
}

const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const blog = blogs.find(b => b.id === Number(id));
    const readingMins = blog ? estimateReadingTime(blog.content) : 0;

    const related = blog ? blogs.filter(b => b.category === blog.category && b.id !== blog.id).slice(0, 3) : [];

    if (!blog) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white">
                <div className="text-center">
                    <h1 className="text-2xl font-semibold mb-4">Blog not found</h1>
                    <Link to="/blog" className="underline text-cyan-200">Back to all articles</Link>
                </div>
            </div>
        );
    }

    // Split content paragraphs for better layout
    const paragraphs = blog.content.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-br from-cyan-800 via-cyan-700 to-sky-700 text-white">
            <Header />
            <main className="flex-1">
                {/* Hero Banner */}
                <section className="relative overflow-hidden border-b border-white/10">
                    <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_30%_40%,#ffffff33,transparent_70%)]" />
                    <div className="container mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-20 relative">
                        <button
                            onClick={() => navigate(-1)}
                            className="mb-6 inline-flex items-center gap-2 text-sm text-cyan-200 hover:text-white transition"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>
                            Back
                        </button>
                        <div className="max-w-4xl mx-auto text-center">
                              <div className="flex flex-wrap justify-center items-center gap-3 text-[11px] uppercase tracking-wider font-medium text-white/70 mb-5">
                                <span className="bg-black/40 backdrop-blur px-3 py-1 rounded-full text-cyan-200 border border-white/10">{blog.category}</span>
                                <span className="px-3 py-1 rounded-full bg-white/10 border border-white/10">{readingMins} min read</span>
                                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Article #{blog.id}</span>
                            </div>
                              <h1 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-center">{blog.title}</h1>
                            {blog.image && (
                                <div className="relative rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-lg shadow-cyan-900/40">
                                    <img
                                        src={blog.image}
                                        alt={blog.title}
                                        className="w-full h-72 md:h-96 object-cover object-center"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                </div>
                            )}
                        </div>
                    </div>
                </section>

                {/* Article Body */}
            <article className="container mx-auto px-6 py-14 md:py-18 max-w-4xl prose prose-invert prose-headings:font-semibold prose-p:text-white/90 text-center">
                    {paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                    ))}
                </article>

                {/* Share Bar */}
                <div className="container mx-auto px-6 max-w-4xl mb-14">
                    <div className="flex flex-wrap items-center gap-4 py-5 border-t border-b border-white/10">
                        <span className="text-xs uppercase tracking-wider text-white/60">Share</span>
                        {[
                            { label: 'Copy Link', action: () => navigator.clipboard.writeText(window.location.href) },
                            { label: 'Twitter', href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(window.location.href)}` },
                            { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}` },
                        ].map(btn => (
                            btn.href ? (
                                <a key={btn.label} href={btn.href} target="_blank" rel="noopener noreferrer" className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition">
                                    {btn.label}
                                </a>
                            ) : (
                                <button key={btn.label} onClick={btn.action} className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-md transition">
                                    {btn.label}
                                </button>
                            )
                        ))}
                    </div>
                </div>

                {/* Related Articles */}
                {related.length > 0 && (
                    <section className="container mx-auto px-6 pb-24 max-w-5xl">
                        <h2 className="text-xl font-semibold mb-6 tracking-tight">Related in {blog.category}</h2>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {related.map(r => (
                                <Link
                                    key={r.id}
                                    to={`/blog/${r.id}`}
                                    className="group rounded-xl overflow-hidden bg-cyan-900/40 border border-white/10 hover:border-cyan-300/40 transition shadow hover:shadow-cyan-900/40 flex flex-col"
                                >
                                    <div className="h-36 overflow-hidden relative">
                                        <img src={r.image} alt={r.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    </div>
                                    <div className="p-4 flex-1 flex flex-col">
                                        <h3 className="text-sm font-semibold mb-2 leading-snug line-clamp-2 group-hover:text-cyan-200 transition">{r.title}</h3>
                                        <span className="mt-auto text-[10px] uppercase tracking-wider text-white/60">Read More →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default BlogDetail;
