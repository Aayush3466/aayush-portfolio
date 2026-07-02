import { ChipIcon, Arrow, CoffeeCup } from "@/components/decorations/Doodles";

const projects = [
  {
    tag: "Computer Vision · Keras Tuner",
    title: "Lung Disease Classification",
    subtitle: "CNN for COVID-19 / Normal / Pneumonia chest X-rays.",
    body: "Built a convolutional pipeline with data augmentation, normalization and Keras Tuner-driven hyperparameter search. The tuner did more than accuracy — it forced honest choices about depth, dropout and augmentation strength.",
    stack: ["TensorFlow", "Keras", "Keras Tuner", "Augmentation"],
    link: null,
  },
  {
    tag: "Deep Learning · Fashion MNIST",
    title: "Fashion MNIST CNN",
    subtitle: "A clean CNN classifier from scratch.",
    body: "Standard benchmark treated as a real study — end-to-end preprocessing, model design, evaluation and error analysis. A quiet project, but it&rsquo;s the one where the muscle memory of shape-checking got built.",
    stack: ["TensorFlow", "Keras", "Data Preprocessing"],
    link: null,
  },
  {
    tag: "SDG · PHP · Still shipping",
    title: "No Hunger Zone",
    subtitle: "A surplus-food redistribution platform.",
    body: "A PHP-based tool that tracks surplus food across locations and routes it to who needs it. Third place at a national hackathon — still being worked on with fresh eyes.",
    stack: ["PHP", "MySQL", "Civic tech"],
    link: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative mt-20 md:mt-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-widerx text-ink/55">
                Notebook · Projects
              </span>
              <span className="inline-block h-px w-14 bg-ink/40" />
            </div>
            <h2 className="font-display text-[42px] md:text-[64px] leading-[1] tracking-tight text-ink">
              Small things
              <br />
              <em className="italic text-rust">built end to end.</em>
            </h2>
          </div>
          <div className="max-w-sm text-[13px] text-inkSoft leading-relaxed">
            Not everything gets a paper. These are the ones I&rsquo;d hand you a
            laptop to try.
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((p, idx) => (
            <article
              key={p.title}
              className={`relative bg-cream/60 border border-ink/15 p-6 ${
                idx === 1 ? "md:mt-8" : ""
              }`}
            >
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widerx text-ink/60">
                <ChipIcon className="w-5 h-5" />
                {p.tag}
              </div>
              <h3 className="font-display text-[26px] leading-tight text-ink mt-3">
                {p.title}
              </h3>
              <p className="text-[13px] italic text-rustDeep mt-1">
                {p.subtitle}
              </p>
              <p className="text-[13.5px] leading-relaxed text-inkSoft mt-4">
                {p.body}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[10px] uppercase tracking-widerx text-ink/70 border border-ink/25 px-2 py-1"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <a
                href={p.link || "#"}
                target={p.link ? "_blank" : undefined}
                rel={p.link ? "noopener noreferrer" : undefined}
                className="mt-5 dashed-frame border border-ink/20 p-3 flex items-center justify-between hover:border-rust transition-colors"
                aria-label={
                  p.link ? "View project" : "Preview link — coming soon"
                }
              >
                <span className="text-[11px] uppercase tracking-widerx text-ink/70">
                  {p.link ? "View project" : "Preview link · coming soon"}
                </span>
                <Arrow className="w-8 h-3" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-4 text-ink/60">
          <CoffeeCup className="w-16 h-16" />
          <div className="font-hand text-[22px] text-rust">
            more brewing — check back after the next commit.
          </div>
        </div>
      </div>
    </section>
  );
}
