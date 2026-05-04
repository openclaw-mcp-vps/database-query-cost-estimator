export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-mono">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Database Tools
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
          Predict Database Query Costs<br />
          <span className="text-[#58a6ff]">Before Execution</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Paste your SQL query, select your database engine, and instantly get a detailed cost breakdown — execution time estimates, resource usage, and optimization suggestions.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $35/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Supports PostgreSQL, MySQL, SQLite, and MSSQL</p>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
          {[
            { label: 'Cost Estimation', desc: 'Static analysis of query plans with database-specific cost models.' },
            { label: 'Resource Forecast', desc: 'Predict CPU, memory, and I/O impact before hitting production.' },
            { label: 'Optimization Tips', desc: 'Actionable suggestions: missing indexes, rewrite hints, and more.' }
          ].map(f => (
            <div key={f.label} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-[#58a6ff] font-semibold mb-1 text-sm">{f.label}</div>
              <div className="text-[#8b949e] text-sm">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] text-xs uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$35</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              'Unlimited query analyses',
              'PostgreSQL, MySQL, SQLite, MSSQL',
              'Detailed cost breakdowns',
              'Index & rewrite suggestions',
              'Query history & export',
              'Priority support'
            ].map(item => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white mb-8 text-center">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Does it connect to my database?',
              a: 'No. Analysis is purely static — you paste the SQL and we model the cost without any live connection or data access.'
            },
            {
              q: 'Which databases are supported?',
              a: 'PostgreSQL, MySQL, SQLite, and Microsoft SQL Server. More engines are on the roadmap.'
            },
            {
              q: 'How accurate are the estimates?',
              a: 'Estimates are based on well-established cost models and query plan heuristics. They are directionally accurate for catching expensive queries early, not a substitute for EXPLAIN ANALYZE on real data.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border-b border-[#21262d] pb-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-10">
        &copy; {new Date().getFullYear()} Database Query Cost Estimator. All rights reserved.
      </footer>
    </main>
  )
}
