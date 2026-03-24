import { getArticleBySlug, getAllArticles } from '@/lib/articles';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map(article => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) {
    return { title: 'Article Not Found' };
  }
  
  return {
    title: `${article.title} | Best SaaS Tools`,
    description: article.description,
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  
  if (!article) {
    notFound();
  }

  // Simple markdown to HTML conversion
  const contentHtml = article.content
    .split('\n\n')
    .map(para => {
      if (para.startsWith('## ')) {
        return `<h2 class="text-2xl font-bold text-slate-900 mt-8 mb-4">${para.slice(3)}</h2>`;
      }
      if (para.startsWith('### ')) {
        return `<h3 class="text-xl font-semibold text-slate-900 mt-6 mb-3">${para.slice(4)}</h3>`;
      }
      if (para.startsWith('- ')) {
        const items = para.split('\n').map(item => item.slice(2)).join('</li><li>');
        return `<ul class="list-disc list-inside space-y-2 text-slate-600 my-4"><li>${items}</li></ul>`;
      }
      if (para.startsWith('|')) {
        // Simple table
        const rows = para.split('\n').filter(r => r.trim() && !r.includes('---'));
        if (rows.length > 0) {
          const headers = rows[0].split('|').filter(c => c.trim()).map(c => `<th class="px-4 py-2 text-left">${c.trim()}</th>`).join('');
          const bodyRows = rows.slice(1).map(row => {
            const cells = row.split('|').filter(c => c.trim()).map(c => `<td class="px-4 py-2">${c.trim()}</td>`).join('');
            return `<tr class="border-t">${cells}</tr>`;
          }).join('');
          return `<table class="w-full border-collapse my-6"><thead><tr class="bg-slate-100">${headers}</tr></thead><tbody>${bodyRows}</tbody></table>`;
        }
      }
      // Affiliate link placeholder
      if (para.includes('[AFFILIATE_LINK]')) {
        return `<div class="bg-blue-50 border border-blue-200 rounded-lg p-6 my-6"><a href="${article.affiliate || '#'}" target="_blank" rel="noopener" class="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition">Try Now →</a></div>`;
      }
      return `<p class="text-slate-600 leading-relaxed my-4">${para}</p>`;
    })
    .join('\n');

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Link href="/" className="text-slate-600 hover:text-slate-900 transition">
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        {/* Category */}
        <span className="text-sm font-medium text-blue-600 uppercase tracking-wide">
          {article.category}
        </span>

        {/* Title */}
        <h1 className="text-4xl font-bold text-slate-900 mt-3 mb-4">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-8 pb-8 border-b">
          <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          <span>•</span>
          <span>10 min read</span>
        </div>

        {/* Description */}
        <p className="text-xl text-slate-600 mb-8">
          {article.description}
        </p>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        {/* Tags */}
        <div className="mt-12 pt-8 border-t">
          <div className="flex flex-wrap gap-2">
            {article.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Affiliate Disclosure */}
        <div className="mt-8 p-4 bg-slate-50 rounded-lg text-sm text-slate-500">
          <strong>Disclosure:</strong> This article contains affiliate links. We may earn a commission if you make a purchase through our links, at no extra cost to you.
        </div>
      </article>

      {/* Related Articles */}
      <section className="bg-slate-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Related Articles</h3>
          <div className="text-slate-500">More articles coming soon...</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Best SaaS Tools. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
