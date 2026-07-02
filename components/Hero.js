import PortraitSuit from "@/components/portraits/PortraitSuit";
import { StarBurst, Arrow } from "@/components/decorations/Doodles";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-10 md:pt-16 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Left — headline */}
          <div className="md:col-span-7 relative">
            <div className="flex items-center gap-3 mb-6">
              <span className="inline-block h-px w-8 bg-ink/40" />
              <span className="text-[11px] uppercase tracking-widerx text-ink/60">
                Kathmandu, Nepal — Research candidate
              </span>
            </div>

            <h1 className="font-display text-[46px] md:text-[74px] leading-[0.98] tracking-tight text-ink">
              Building bridges
              <br />
              between <em className="italic text-rust">machine learning</em>
              <br />
              and the messy <em className="italic">real world.</em>
            </h1>

            <div className="mt-8 max-w-xl text-[15px] md:text-[16px] leading-relaxed text-inkSoft">
              <p>
                I&rsquo;m <strong className="text-ink">Aayush Adhikari</strong>
                &nbsp;— a B.Tech Computer Science graduate working across
                applied ML in cybersecurity, bioinformatics and computer
                vision. I like hybrid models, careful benchmarks, and papers
                that ship real defaults.
              </p>
              <p className="mt-4 font-hand text-[22px] leading-tight text-rustDeep">
                Currently open to research assistant &amp; PhD opportunities.
              </p>
            </div>

            {/* Little marker row */}
            <div className="mt-8 flex flex-wrap items-center gap-4 md:gap-6">
              <a
                href="#research"
                className="inline-flex items-center gap-3 bg-ink text-cream text-[12px] uppercase tracking-widerx px-5 py-3 hover:bg-rust transition-colors"
              >
                Start with the research
                <Arrow className="w-8 h-3" color="#faf3e5" />
              </a>
              <a
                href="#contact"
                className="text-[12px] uppercase tracking-widerx text-ink/80 border-b border-ink/40 pb-0.5 hover:text-rust hover:border-rust"
              >
                Or just email me →
              </a>
            </div>
          </div>

          {/* Right — portrait card */}
          <div className="md:col-span-5 relative">
            <div className="relative mx-auto max-w-[380px]">
              {/* Backing paper card */}
              <div className="absolute -inset-4 bg-paperDeep/50 -rotate-2 border border-ink/10" />
              <div className="relative bg-paperDeep/40 p-4 border border-ink/15 rotate-[1deg]">
                <PortraitSuit className="w-full h-auto" />
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-widerx text-ink/60">
                  <span>Kathmandu · Field Notebook</span>
                  <span>№ 001</span>
                </div>
              </div>

              {/* Handwritten annotation */}
              <div className="absolute -top-6 -right-2 md:-right-8 rotate-[6deg]">
                <span className="font-hand text-[24px] text-rust">
                  the one where he
                </span>
                <br />
                <span className="font-hand text-[24px] text-rust ml-6">
                  chose research →
                </span>
              </div>

              <div className="absolute -bottom-8 -left-6 rotate-[-4deg]">
                <StarBurst className="w-10 h-10" color="#b95a34" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 md:mt-24 border-t border-b border-ink/15">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-ink/15">
            <Stat label="B.Tech CGPA" value="8.93" sub="/ 10.00" />
            <Stat label="Research Works" value="6" sub="two IEEE ICCCNT" />
            <Stat label="Domains" value="4" sub="cyber · bio · CV · opt." />
            <Stat label="Est." value="2021" sub="COMPEX cohort" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, sub }) {
  return (
    <div className="p-6 md:p-8">
      <div className="text-[10px] uppercase tracking-widerx text-ink/55 mb-2">
        {label}
      </div>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-[42px] md:text-[52px] leading-none text-ink">
          {value}
        </span>
        <span className="text-[11px] uppercase tracking-widerx text-ink/60">
          {sub}
        </span>
      </div>
    </div>
  );
}
