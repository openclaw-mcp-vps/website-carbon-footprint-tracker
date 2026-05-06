export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Eco-friendly web development
        </div>
        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Monitor Your Website&apos;s<br />
          <span className="text-[#58a6ff]">Environmental Impact</span>
        </h1>
        <p className="text-xl text-[#8b949e] mb-10 max-w-2xl mx-auto">
          Track CO2 emissions from every page load, benchmark against industry standards, and get actionable recommendations to make your site greener.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#238636] hover:bg-[#2ea043] text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Start Tracking — $9/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">2.5g</div>
            <div className="text-sm text-[#8b949e] mt-1">avg CO2 per page view</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">100+</div>
            <div className="text-sm text-[#8b949e] mt-1">sites monitored</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-[#58a6ff]">40%</div>
            <div className="text-sm text-[#8b949e] mt-1">avg emission reduction</div>
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className="bg-[#161b22] border-y border-[#30363d] py-12">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl mb-2">🌱</div>
            <h3 className="font-semibold text-white mb-1">Real-time Monitoring</h3>
            <p className="text-sm text-[#8b949e]">Automated scans measure carbon output on every page load using the Website Carbon API.</p>
          </div>
          <div>
            <div className="text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-white mb-1">Multi-site Dashboard</h3>
            <p className="text-sm text-[#8b949e]">Track all your properties in one place with historical trends and benchmarks.</p>
          </div>
          <div>
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold text-white mb-1">Optimization Tips</h3>
            <p className="text-sm text-[#8b949e]">Get prioritized, actionable recommendations to cut emissions and improve performance.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] mb-8">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Up to 10 websites tracked",
              "Daily automated scans",
              "CO2 emissions dashboard",
              "Optimization recommendations",
              "Email alerts & reports",
              "Website Carbon API integration"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#3fb950]">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How is website carbon calculated?</h3>
            <p className="text-[#8b949e] text-sm">We use the Website Carbon API which measures data transfer, energy intensity of web data, energy source of the data centre, carbon intensity of electricity, and website traffic to estimate CO2 emissions per page view.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do I need to install anything on my site?</h3>
            <p className="text-[#8b949e] text-sm">No installation required. Just enter your website URL and we handle all the analysis remotely. No code changes, no plugins, no tracking scripts needed on your end.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes, absolutely. You can cancel your subscription at any time from your billing portal. You&apos;ll retain access until the end of your current billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        <p>© {new Date().getFullYear()} Website Carbon Footprint Tracker. Built for a greener web.</p>
      </footer>
    </main>
  );
}
