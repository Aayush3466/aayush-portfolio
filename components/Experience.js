const roles = [
  {
    when: "Feb 2024 — 2025",
    role: "Research Student",
    org: "C. V. Raman Global University · Bhubaneswar, India",
    supervisor: "Supervisor — Dr. Debendra Muduli",
    bullets: [
      "Cybersecurity: DDoS attack detection and prediction with hybrid ML models; drafted a custom web proxy policy to translate models into filtering rules.",
      "Bioinformatics: PSO-driven feature selection for microarray classification in distributed compute environments.",
      "Contributed two IEEE ICCCNT submissions and one first-author journal manuscript.",
    ],
  },
  {
    when: "Jun 2023 — Jul 2023",
    role: "Data Science Intern",
    org: "Code Clause",
    supervisor: "Mentored practicum",
    bullets: [
      "Hands-on data analysis, ML modeling and statistical work under senior mentorship.",
      "Shipped small internal projects around preprocessing and evaluation.",
    ],
  },
  {
    when: "Jun 2024",
    role: "Volunteer Instructor",
    org: "Nepal Scout & Youth Vision Crew · Kathmandu",
    supervisor: "Community engagement",
    bullets: [
      "Ran a workshop on machine learning fundamentals for youth participants — from what a model actually is, up to a small hands-on demo.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative mt-24 md:mt-32">
      <div className="bg-night text-cream torn-top torn-bottom">
        <div className="mx-auto max-w-6xl px-6 md:px-10 py-16 md:py-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[11px] uppercase tracking-widerx text-cream/60">
              The chalkboard · Experience
            </span>
            <span className="inline-block h-px w-14 bg-cream/40" />
          </div>

          <h2 className="font-display text-[42px] md:text-[64px] leading-[1] tracking-tight">
            Where I&rsquo;ve
            <br />
            <em className="italic text-clay">actually shown up.</em>
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {roles.map((r) => (
              <article key={r.role + r.org} className="relative">
                <div className="text-[11px] uppercase tracking-widerx text-clay">
                  {r.when}
                </div>
                <h3 className="font-display text-[26px] md:text-[28px] leading-tight text-cream mt-2">
                  {r.role}
                </h3>
                <div className="text-[13px] text-cream/80 mt-1">{r.org}</div>
                <div className="text-[11px] italic text-cream/55 mt-1">
                  {r.supervisor}
                </div>

                <ul className="mt-5 space-y-3">
                  {r.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-[13.5px] leading-relaxed text-cream/85 pl-4 relative"
                    >
                      <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-rust" />
                      {b}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-14 md:mt-20 border-t border-cream/15 pt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="font-hand text-[22px] text-clay">
              still writing — come by today
            </span>
            <span className="text-[10px] uppercase tracking-widerx text-cream/55">
              Notes taped to the wall · never comprehensive
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
