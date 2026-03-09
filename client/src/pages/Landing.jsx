import { Link } from 'react-router-dom';

const features = [
  {
    icon: '📋',
    title: 'Free to publish',
    desc: 'Post as many ads as you need — no fees, no limits.',
  },
  {
    icon: '💼',
    title: 'Commercial & Non-commercial',
    desc: 'Whether you\'re selling a business service or giving away furniture — Adly fits both.',
  },
  {
    icon: '🔍',
    title: 'Easy to browse',
    desc: 'Filter by category and type. Find exactly what you need in seconds.',
  },
];

const categories = [
  'Electronics', 'Vehicles', 'Real Estate', 'Services', 'Other'
];

export default function Landing() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--color-app-bg)]">

      {/* Background radial decorators */}
      <div
        className="pointer-events-none fixed -top-32 -left-32 w-[600px] h-[600px] rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none fixed -bottom-32 -right-32 w-[700px] h-[700px] rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, var(--color-primary) 0%, transparent 70%)',
        }}
      />

      {/* Hero */}
      <section className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
        <div
          className="inline-block text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6 bg-[var(--color-primary-light)] text-[var(--color-primary-hover)]"
        >
          Your local classifieds
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Post and browse ads{' '}
          <span className="text-[var(--color-primary)]">without</span> the clutter
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Adly is a clean, modern classifieds platform. Post commercial or non-commercial ads, browse by category, and connect with people near you.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="px-8 py-3.5 rounded-[20px] font-semibold text-white transition-all hover:opacity-90 shadow-lg bg-[var(--color-primary)] shadow-primary/30"
          >
            Register for free
          </Link>
          <Link
            to="/ads"
            className="px-8 py-3.5 rounded-[20px] font-semibold transition-all border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary-light)]"
          >
            Browse Ads
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-7 shadow-sm border border-[var(--color-primary-border)]"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-5xl mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Browse by category</h2>
        <p className="text-gray-500 mb-8 text-sm">We cover all the essentials</p>
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-5 py-2.5 rounded-[20px] text-sm font-medium border bg-[var(--color-primary-light)] border-[var(--color-primary-border)] text-[var(--color-primary-hover)]"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div
          className="rounded-3xl text-center py-14 px-8"
          style={{
            background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
            boxShadow: '0 8px 40px rgba(0,200,150,0.25)',
          }}
        >
          <h2 className="text-3xl font-bold text-white mb-3">Ready? Post your first ad today.</h2>
          <p className="text-green-100 mb-8 text-base">It takes less than a minute. No payment required.</p>
          <Link
            to="/register"
            className="inline-block bg-white px-8 py-3.5 rounded-[20px] font-semibold transition-all hover:opacity-90 text-[var(--color-primary)]"
          >
            Get started — it&apos;s free
          </Link>
        </div>
      </section>
    </div>
  );
}
