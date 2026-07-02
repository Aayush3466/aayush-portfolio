const groups = [
  {
    label: "Languages",
    items: [
      { name: "Python", note: "primary daily driver" },
      { name: "JavaScript", note: "web + tooling" },
    ],
  },
  {
    label: "ML & AI",
    items: [
      { name: "TensorFlow / Keras", note: "training loops, tuner" },
      { name: "Scikit-Learn", note: "baselines & pipelines" },
      { name: "XGBoost", note: "tree ensembles" },
      { name: "Ensemble Methods", note: "voting, stacking" },
      { name: "Transformers · RAG", note: "chatbot stack" },
    ],
  },
  {
    label: "Data & Optimization",
    items: [
      { name: "Pandas · NumPy", note: "wrangling & math" },
      { name: "Matplotlib", note: "quick honest charts" },
      { name: "Particle Swarm Opt.", note: "feature selection" },
      { name: "Data Preprocessing", note: "the actual 80%" },
    ],
  },
  {
    label: "Frameworks",
    items: [
      { name: "Django", note: "server-side workflows" },
      { name: "React", note: "component UIs" },
    ],
  },
  {
    label: "Research craft",
    items: [
      { name: "Model development", note: "hybrid systems" },
      { name: "Research writing", note: "IEEE + journal" },
      { name: "Data visualization", note: "figures that stand alone" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative mt-24 md:mt-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-widerx text-ink/55">
                Tools on the bench
              </span>
              <span className="inline-block h-px w-14 bg-ink/40" />
            </div>
            <h2 className="font-display text-[42px] md:text-[64px] leading-[1] tracking-tight text-ink">
              What&rsquo;s in the
              <br />
              <em className="italic text-rust">field kit.</em>
            </h2>
          </div>
          <div className="max-w-sm text-[13px] text-inkSoft leading-relaxed">
            No badges. Just the tools I actually reach for when a problem
            lands on the desk.
          </div>
        </div>

        <div className="mt-10 md:mt-14 border-t border-ink/15">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5">
            {groups.map((g) => (
              <div
                key={g.label}
                className="border-b lg:border-b-0 lg:border-r border-ink/15 last:border-r-0 p-6 md:p-7"
              >
                <div className="text-[11px] uppercase tracking-widerx text-rust mb-4">
                  {g.label}
                </div>
                <ul className="space-y-3">
                  {g.items.map((it) => (
                    <li key={it.name} className="text-[13.5px] text-ink">
                      <div className="font-display text-[16px] leading-tight">
                        {it.name}
                      </div>
                      <div className="text-[11.5px] italic text-inkSoft mt-0.5">
                        {it.note}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
