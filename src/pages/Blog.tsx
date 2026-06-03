import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/blogData';
import { BlogPost, AppRoute } from '../types';

interface Props {
  readPostSlug: string | null;
  onReadPost: (slug: string | null) => void;
  onOpenAudit: () => void;
}

export default function Blog({ readPostSlug, onReadPost, onOpenAudit }: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter logic
  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'all' ||
      post.category.toLowerCase().replace(' ', '-').includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const categories = [
    { label: 'All Articles', slug: 'all' },
    { label: '™ Trademark', slug: 'trademark' },
    { label: '© Copyright', slug: 'copyright' },
    { label: '💡 Patent', slug: 'patent' },
    { label: '🌍 Global IP', slug: 'global' },
    { label: '🚀 Startup Legal', slug: 'startup' },
  ];

  const recentPosts = BLOG_POSTS.slice(0, 4);

  // If reading individual post detail
  if (readPostSlug) {
    const post = BLOG_POSTS.find((p) => p.slug === readPostSlug);
    if (!post) {
      onReadPost(null);
      return null;
    }

    const otherArticleSuggestions = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

    return (
      <div className="animate-in fade-in duration-200">
        
        {/* Article header */}
        <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
              <span className="hover:underline cursor-pointer" onClick={() => onReadPost(null)}>Blog</span>
              <span>/</span>
              <span className="text-primary-navy font-semibold">Article Detail</span>
            </div>

            <div className="max-w-4xl space-y-4">
              <div className="art-cat text-xs font-bold text-orange-cta uppercase tracking-widest">{post.category}</div>
              <h1 className="font-serif font-bold text-2.5xl sm:text-4.5xl text-primary-navy leading-snug tracking-tight">
                {post.title}
              </h1>

              {/* Author item */}
              <div className="flex items-center gap-4 flex-wrap pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-border-slate bg-gray-50 flex items-center justify-center font-serif font-bold text-sm text-orange-cta">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-primary-navy">{post.author}</h4>
                    <p className="text-[10px] text-neutral-slate">{post.authorRole}</p>
                  </div>
                </div>
                <div className="w-px h-5 bg-border-slate hidden sm:block"></div>
                <div className="text-xs text-neutral-slate font-light">📅 Published: {post.date} · ⏱ {post.readTime}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Layout */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Content left */}
              <div className="lg:col-span-8">
                <div
                  className="prose max-w-none text-neutral-slate font-light text-sm sm:text-base leading-relaxed space-y-5"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Sub Share Row */}
                <div className="flex border-t border-b border-border-slate py-4 my-10 items-center justify-between gap-4 flex-wrap text-xs text-neutral-slate">
                  <span>Is this article helpful? Feel free to distribute or share with other founders.</span>
                  <div className="flex gap-2.5">
                    <button
                      onClick={() => alert(`Link copied: ${window.location.origin}/pages/blog/${post.slug}`)}
                      className="border border-border-slate hover:bg-gray-100 px-3.5 py-1.5 rounded-lg transition-smooth font-semibold cursor-pointer"
                    >
                      🔗 Copy Link
                    </button>
                    <a
                      href={`https://wa.me/?text=Check%20out%20this%20article:%20${post.title}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#25D366] text-white px-3.5 py-1.5 rounded-lg transition-smooth font-semibold shadow-sm"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Author Info Panel details */}
                <div className="bg-gray-50 border border-border-slate p-6 rounded-2xl flex gap-4 items-start flex-col sm:flex-row">
                  <div className="w-14 h-14 bg-white border border-border-slate text-orange-cta font-serif font-bold text-2xl flex items-center justify-center rounded-full flex-shrink-0">
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy mb-0.5">{post.author}</h4>
                    <div className="text-[11px] text-orange-cta font-medium mb-2">{post.authorRole} • I-Pro Solutions</div>
                    <p className="text-xs text-neutral-slate leading-relaxed font-light">
                      Senior IP partner guiding compliance filings centrally. Managing over 3,000 corporate portfolios under active registry supervision.
                    </p>
                  </div>
                </div>

                {/* Read Other Articles Suggestion */}
                <div className="mt-14 space-y-6">
                  <h3 className="font-serif font-bold text-xl text-primary-navy">Other Suggested Readings</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {otherArticleSuggestions.map((item) => (
                      <button
                        key={item.title}
                        onClick={() => {
                          onReadPost(item.slug);
                          window.scrollTo(0,0);
                        }}
                        className="bg-white border border-border-slate hover:border-orange-cta/30 rounded-xl p-4 text-left transition-smooth hover:scale-[1.01] focus:outline-none cursor-pointer flex flex-col justify-between"
                      >
                        <div>
                          <div className="text-2xl mb-2">{item.icon}</div>
                          <h4 className="font-bold text-xs text-primary-navy mb-1 leading-snug">{item.title}</h4>
                        </div>
                        <span className="text-[10.5px] font-semibold text-orange-cta mt-2 block">Read Post &rarr;</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-10">
                  <button
                    onClick={() => onReadPost(null)}
                    className="text-xs font-semibold text-orange-cta hover:underline focus:outline-none cursor-pointer"
                  >
                    &larr; Back to all blog articles
                  </button>
                </div>
              </div>

              {/* Sidebar right */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 select-none">
                <div className="bg-primary-navy text-white p-5 rounded-2xl border border-white/5 space-y-3 shadow-md">
                  <span className="text-xl">📬</span>
                  <h4 className="font-bold text-sm tracking-tight">Need Brand Guidance?</h4>
                  <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                    Our registered legal attorneys stand ready to assess your trademark availability completely free.
                  </p>
                  <button
                    onClick={onOpenAudit}
                    className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-bold py-2.5 rounded-lg shadow transition-smooth cursor-pointer"
                  >
                    Request Free Audit
                  </button>
                </div>

                <div className="bg-white border border-border-slate p-5 rounded-2xl">
                  <h4 className="font-bold text-xs text-primary-navy uppercase tracking-wider mb-3">Recent Posts</h4>
                  <div className="space-y-3">
                    {recentPosts.map((rp) => (
                      <button
                        key={rp.title}
                        onClick={() => {
                          onReadPost(rp.slug);
                          window.scrollTo(0, 0);
                        }}
                        className="flex gap-3 text-left focus:outline-none cursor-pointer group"
                      >
                        <div className="w-10 h-10 rounded-lg bg-gray-50 border border-border-slate flex items-center justify-center font-bold text-sm text-primary-navy group-hover:border-orange-cta/30 transition-smooth">
                          {rp.icon}
                        </div>
                        <div>
                          <div className="text-xs font-medium text-gray-800 line-clamp-2 leading-snug group-hover:text-orange-cta transition-smooth">{rp.title}</div>
                          <div className="text-[10px] text-neutral-slate font-light mt-0.5">{rp.date}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Blog header */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
              <span>Home</span>
              <span>/</span>
              <span className="text-primary-navy font-semibold">Blog</span>
            </div>
            <div className="page-tag">Knowledge Hub</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-3">
              IP &amp; Legal <em>Knowledge</em>
            </h1>
            <p className="text-neutral-slate font-light text-sm sm:text-base leading-relaxed max-w-md">
              Expert articles on trademark registration, copyright, patent specification, and e-commerce growth strategies.
            </p>
          </div>

          {/* Search bar */}
          <div className="bg-white border border-border-slate p-5 rounded-2xl shadow-sm">
            <h4 className="font-bold text-xs text-primary-navy uppercase tracking-wider mb-2.5">Search Articles</h4>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search class, copyright, GST..."
                className="flex-1 bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-sm text-gray-800 transition-smooth"
              />
              <button
                type="button"
                className="bg-primary-navy hover:bg-secondary-navy text-white text-xs font-semibold px-4 py-2 rounded-lg transition-smooth cursor-pointer"
              >
                Search
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-3">
              {['Trademark', 'Copyright', 'Objection', 'Software', 'MSME'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchQuery(tag)}
                  className="text-[11px] text-neutral-slate bg-gray-50 border border-border-slate py-1 px-3 rounded-full hover:border-gray-400 transition-smooth cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Area */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Products Left */}
            <div className="lg:col-span-8">
              
              {/* Category tabs */}
              <div className="flex flex-wrap gap-2 mb-8">
                {categories.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => setSelectedCategory(c.slug)}
                    className={`text-xs sm:text-sm px-4 py-2 rounded-full border transition-smooth cursor-pointer ${
                      selectedCategory === c.slug
                        ? 'bg-orange-50 border-orange-cta text-orange-cta font-medium'
                        : 'bg-white border-border-slate text-neutral-slate hover:border-gray-400'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Grid content */}
              {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {filteredPosts.map((post) => (
                    <button
                      key={post.title}
                      onClick={() => {
                        onReadPost(post.slug);
                        window.scrollTo(0,0);
                      }}
                      className="bg-white border border-border-slate hover:border-orange-cta/30 rounded-2xl overflow-hidden text-left flex flex-col justify-between hover:scale-[1.01] transition-smooth cursor-pointer group shadow-sm focus:outline-none"
                    >
                      <div>
                        <div className="h-32 bg-gray-50 border-b border-border-slate flex items-center justify-center text-4xl select-none group-hover:scale-102 transition-smooth">
                          {post.icon}
                        </div>
                        <div className="p-5">
                          <span className="text-[10px] font-bold uppercase text-orange-cta tracking-wider mb-1.5 block">
                            {post.category}
                          </span>
                          <h4 className="font-serif font-bold text-base text-primary-navy leading-snug mb-2 group-hover:text-orange-cta transition-smooth line-clamp-2">
                            {post.title}
                          </h4>
                          <p className="text-neutral-slate text-xs font-light leading-relaxed line-clamp-3 mb-4">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-2 border-t border-border-slate/40 flex justify-between items-center text-[10.5px] text-neutral-slate mt-auto w-full">
                        <span>📅 {post.date}</span>
                        <span className="text-orange-cta font-semibold group-hover:underline">Read Post &rarr;</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-dashed border-border-slate rounded-2xl bg-gray-50/50">
                  <div className="text-4xl mb-3">📬</div>
                  <h4 className="font-bold text-base text-primary-navy">No articles matched</h4>
                  <p className="text-xs text-neutral-slate max-w-xs mx-auto leading-relaxed mt-1 mb-4">
                    Try searching with other keywords or clear filter categories to view all published guides.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="text-xs font-semibold text-orange-cta hover:underline cursor-pointer"
                  >
                    Clear search filters
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar Right */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-secondary-navy text-white p-5 rounded-2xl border border-white/5 space-y-3 shadow-md">
                <span className="text-2xl block mb-2">📩</span>
                <h4 className="font-bold text-sm tracking-tight text-white leading-tight">IP Legal Updates</h4>
                <p className="text-[11px] text-gray-300 font-light leading-relaxed mb-4">
                  Get weekly trademark, copyright and patent filing reminders from our registered legal partners — completely free.
                </p>
                <div className="space-y-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-white/5 border border-white/15 focus:border-orange-cta outline-none rounded-lg px-3 py-2 text-xs text-white"
                  />
                  <button
                    onClick={() => alert('✅ Subscribed! Watch for your first IP update.')}
                    className="w-full bg-accellx-teal text-white hover:bg-accellx-teal-hover transition-smooth font-semibold py-2.5 rounded-lg text-xs cursor-pointer focus:outline-none"
                  >
                    Subscribe Free
                  </button>
                </div>
              </div>

              <div className="bg-white border border-border-slate p-5 rounded-2xl">
                <h4 className="font-bold text-xs text-primary-navy uppercase tracking-wider mb-3">Popular Tags</h4>
                <div className="flex flex-wrap gap-1.5">
                  {['Trademark', 'Objection', 'Madrid Protocol', 'SaaS', 'D2C', 'MSME', 'Rebate code', 'Copyright'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setSearchQuery(t)}
                      className="text-xs text-neutral-slate bg-gray-50 border border-border-slate py-1 px-2.5 rounded-full hover:border-gray-400 transition-smooth cursor-pointer"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
