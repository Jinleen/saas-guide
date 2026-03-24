import { getAllArticles } from '@/lib/articles';
import Link from 'next/link';

export default function Home() {
  const articles = getAllArticles();

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-slate-900">
            🚀 Best SaaS Tools
          </h1>
          <p className="text-slate-600 mt-1">
            Expert reviews and comparisons of the best software tools for your business
          </p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Find the Perfect Tool for Your Needs
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            In-depth reviews, comparisons, and recommendations to help you choose the right software.
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {['Project Management', 'CRM', 'Email Marketing', 'Accounting', 'Design', 'AI Tools'].map(cat => (
            <span key={cat} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm font-medium hover:bg-slate-200 cursor-pointer transition">
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Latest Reviews</h3>
        
        {articles.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-lg">
            <p className="text-slate-500">Articles coming soon...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <Link 
                key={article.slug} 
                href={`/article/${article.slug}`}
                className="bg-white rounded-lg border hover:shadow-lg transition group"
              >
                <div className="p-6">
                  <span className="text-xs font-medium text-blue-600 uppercase tracking-wide">
                    {article.category}
                  </span>
                  <h4 className="text-lg font-semibold text-slate-900 mt-2 group-hover:text-blue-600 transition">
                    {article.title}
                  </h4>
                  <p className="text-slate-600 mt-2 text-sm line-clamp-3">
                    {article.description}
                  </p>
                  <div className="mt-4 flex items-center text-sm text-slate-500">
                    <span>{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Newsletter */}
      <section className="bg-slate-900 text-white py-16 mt-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Get Weekly Tool Recommendations</h3>
          <p className="text-slate-300 mb-6">Join 5,000+ professionals who receive our curated software picks every week.</p>
          <div className="flex max-w-md mx-auto gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-lg text-slate-900"
            />
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Best SaaS Tools. All rights reserved.</p>
          <p className="mt-2">Some links on this site are affiliate links. We may earn a commission at no extra cost to you.</p>
        </div>
      </footer>
    </main>
  );
}
