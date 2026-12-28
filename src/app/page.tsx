import Link from 'next/link';
import Portfolio from '@/components/Portfolio';
import Products from '@/components/Products';
import Services from '@/components/Services';
import Philosophy from '@/components/Philosophy';
import Team from '@/components/Team';
import CTA from '@/components/CTA';

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)] min-h-screen flex flex-col items-center justify-center pt-20 pb-12 transition-colors duration-500">
        
        {/* Bespoke Background Element instead of generic mesh */}
        <div className="absolute inset-0 z-0 flex justify-center items-center pointer-events-none opacity-20 dark:opacity-10">
          <div className="w-[800px] h-[400px] bg-[var(--accent)] blur-[150px] rounded-full mix-blend-screen"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
          
          {/* Announcement Badge */}
          <div className="hero-enter mb-8">
            <Link href="/#channels" className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--foreground)]/10 text-sm opacity-80 transition-transform duration-[160ms] ease-out-custom hover:opacity-100 active:scale-[0.97] select-none bg-[var(--foreground)]/5 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
              <span className="font-medium">Our channels passed 2.2M views</span>
            </Link>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight mb-8 hero-enter delay-50 leading-[1.05]">
            Privacy-first web tools. <br className="hidden md:block" /> Content sites. Video channels.
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl opacity-70 max-w-2xl mb-12 leading-relaxed hero-enter delay-100">
            Netizen Labs is a solo indie studio run by Abu Sufyan in Lahore. We build WebToolkit Pro — 160 free developer tools that run entirely in your browser — plus content sites and video channels researched first, published on a cadence, and judged on real numbers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 items-center hero-enter delay-150">
            <Link 
              href="/contact" 
              className="px-8 py-4 rounded-[12px] bg-[var(--foreground)] text-[var(--background)] font-bold flex items-center gap-2 group transition-all duration-[160ms] ease-out-custom hover:scale-[1.02] active:scale-[0.97] select-none shadow-lg"
            >
              Work With Us
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform duration-[160ms] ease-out-custom"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </Link>
            <Link 
              href="/#channels" 
              className="px-8 py-4 rounded-[12px] border border-[var(--foreground)]/20 font-bold transition-all duration-[160ms] ease-out-custom hover:bg-[var(--foreground)]/5 active:scale-[0.97] select-none backdrop-blur-sm"
            >
              See Our Channels
            </Link>
          </div>

          {/* Proof Strip */}
          <div className="mt-12 pt-6 border-t border-[var(--foreground)]/10 w-full max-w-3xl hero-enter delay-300">
            <p className="text-sm opacity-50 uppercase tracking-[0.2em] mb-6 font-mono font-semibold">
              Proof, not promises
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[var(--accent)]">1.2M</div>
                <div className="text-xs uppercase tracking-widest opacity-60 font-bold">Views in 30 days, one series</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[var(--accent)]">429,876</div>
                <div className="text-xs uppercase tracking-widest opacity-60 font-bold">Channel views in under 2 months</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[var(--accent)]">20+</div>
                <div className="text-xs uppercase tracking-widest opacity-60 font-bold">Digital products &amp; books live</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      

      {/* Tools & Sites */}
      <section id="tools-sites" className="py-24 bg-[var(--background)] border-t border-[var(--foreground)]/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">Tools &amp; Sites</h2>
            <p className="text-lg opacity-80">Privacy-first web tools and content sites, built and run in the open.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: 'WebToolkit Pro', href: 'https://wtkpro.site', domain: 'wtkpro.site', desc: '160 free, privacy-first developer tools. Formatting, decoding, converting, validating — all client-side, your input never leaves your machine.' },
              { name: 'TradeConvert', href: 'https://tradeconvert.pro', domain: 'tradeconvert.pro', desc: 'Trade and unit calculators with exact answers.' },
              { name: 'Route & Rucksack', href: 'https://routeandrucksack.site', domain: 'routeandrucksack.site', desc: 'Hiking gear guides and Pakistan trekking guides.' },
              { name: 'Small Space Sorted', href: 'https://smallspacesorted.site', domain: 'smallspacesorted.site', desc: 'Small-home organization for renters.' },
              { name: 'Tax For Freelancers', href: 'https://taxforfreelancers.online', domain: 'taxforfreelancers.online', desc: '1099 and self-employment tax calculators for US freelancers, with worked examples and quarterly payment due dates.' },
              { name: 'Severance Calculator', href: 'https://severancecalculator.xyz', domain: 'severancecalculator.xyz', desc: 'Severance and gratuity calculators by country, based on local labor-law formulas.' },
              { name: 'StudyNova', href: 'https://getstudynova.online', domain: 'getstudynova.online', desc: 'GPA, final-grade, and attendance calculators for students.' },
              { name: 'Counting The Cold', href: 'https://www.youtube.com/@CountingTheCold', domain: 'youtube.com/@CountingTheCold', desc: 'Animated survival stories, new episode every 3 days.' },
            ].map((site) => (
              <Link key={site.name} href={site.href} target="_blank" rel="noopener noreferrer" className="group rounded-3xl border border-[var(--foreground)]/10 p-8 hover:bg-[var(--foreground)]/5 transition-colors">
                <h3 className="text-2xl font-bold mb-2">{site.name}</h3>
                <p className="text-sm font-mono text-[var(--accent)] mb-4">{site.domain}</p>
                <p className="opacity-70 leading-relaxed">{site.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Portfolio />
      <Products />
      <Services />
      <Philosophy />
      <Team />
      
      {/* Long-tail copy for SEO/LLM discovery */}
      <section className="py-16 bg-[var(--background)]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-sm md:text-base opacity-50 leading-relaxed font-mono">
            Netizen Labs is a solo indie studio run by Abu Sufyan in Lahore, working worldwide, building privacy-first web tools such as WebToolkit Pro (160 free developer tools), content sites, and video channels. We produce AI-generated short-form video for YouTube Shorts, Facebook Reels and TikTok, publish digital planners and workbooks under CareNest and Planners &amp; Printables Studio, and release large-print puzzle and coloring books on Amazon KDP. For brands, we offer AI video production, AI UGC ad creatives and channel building.
          </p>
        </div>
      </section>

      <CTA />
    </>
  );
}
