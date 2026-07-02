import { BeakerIcon, Arrow } from "@/components/decorations/Doodles";

const columns = [
  {
    label: "Peer-Reviewed",
    kicker: "Conference · IEEE",
    icon: "IEEE",
    items: [
      {
        title: "Enhancing DDoS Attack Detection",
        subtitle: "A Hybrid SVM–Decision Tree Ensemble Approach.",
        venue: "IEEE ICCCNT 15th · IIT-Mandi",
        note: "Combined SVM with Decision Trees on the CICDDoS2019 dataset; the ensemble outperformed either base learner on the imbalanced attack classes.",
        tags: ["Cybersecurity", "Ensemble", "CICDDoS2019"],
        previewSlot: true,
        link: "https://ieeexplore.ieee.org/abstract/document/10725813",
      },
      {
        title: "Predicting DDoS Attacks with ALDDoS",
        subtitle: "Random Forest & XGBoost with a custom web proxy policy.",
        venue: "IEEE ICCCNT 15th · IIT-Mandi",
        note: "Extended detection into prediction with tree-based ensembles on the ALDDoS dataset, then wrapped the model in a small web proxy policy for practical filtering.",
        tags: ["Cybersecurity", "XGBoost", "Proxy Policy"],
        previewSlot: true,
        link: "https://ieeexplore.ieee.org/abstract/document/10724816",
      },
    ],
  },
  {
    label: "Under Review",
    kicker: "Journal & Preprints",
    icon: "arXiv",
    items: [
      {
        title: "Beyond Single-Window Classification",
        subtitle:
          "A temporally validated framework for adjacent Reddit mental-health communities.",
        venue:
          "Submitted to Information Processing & Management (Elsevier) · Under Review",
        note: "Co-authored with Bikesh Sedhain. A large-scale adjacent-community Reddit depression classification framework across 265,472 users (AUC = 0.8779), using strict temporal holdout validation — general-purpose embeddings beat domain-pretrained MentalBERT, and LIME outperforms SHAP on faithfulness metrics.",
        tags: ["NLP", "Reddit", "Mental Health"],
        previewSlot: true,
        link: null,
      },
      {
        title: "Two-Stage Ensemble Feature Selection with PSO",
        subtitle: "Microarray classification in distributed environments.",
        venue: "Submitted to Results in Engineering · arXiv preprint",
        note: "First-authored. A two-stage ensemble feature selector driven by Particle Swarm Optimization for high-dimensional microarray gene data across distributed compute nodes.",
        tags: ["Bioinformatics", "PSO", "Feature Selection"],
        previewSlot: true,
        link: "https://arxiv.org/pdf/2507.04251",
      },
      {
        title: "Quantum-Enhanced Ensemble for Requirements Classification",
        subtitle: "Variational quantum circuits × classical ML × transformers.",
        venue: "Manuscript completed",
        note: "Co-authored. A hybrid quantum-classical stack for classifying functional vs non-functional software requirements — 95.05% accuracy on the working benchmark.",
        tags: ["Quantum ML", "Software Engg.", "Transformers"],
        previewSlot: true,
        link: "https://drive.google.com/file/d/1jt5a8j8_latYi8JOQ4c1D898k_ZXEGFj/view?usp=sharing",
      },
    ],
  },
  {
    label: "Individual Works",
    kicker: "Solo Projects",
    icon: "solo",
    items: [
      {
        title: "Deep Learning for Nepali Currency",
        subtitle:
          "MobileNetV2 for real-time denomination & counterfeit detection.",
        venue: "Independent research",
        note: "Trained and optimized a MobileNetV2 classifier tuned for on-device inference, targeted at real-time classification of Nepali notes and counterfeit flags.",
        tags: ["Computer Vision", "MobileNetV2", "On-device"],
        previewSlot: true,
        link: "https://drive.google.com/file/d/1nnKu2hDEEVSNoMFKjTxycE2BgBpsPk0V/view?usp=sharing",
      },
      {
        title: "Mental Health Chatbot — Emotion & Guidance",
        subtitle: "Whisper ASR · fine-tuned DistilRoBERTa · RAG.",
        venue: "Independent research",
        note: "A 24/7 support prototype combining voice input (Whisper), an emotion classifier fine-tuned from DistilRoBERTa, and a RAG pipeline for grounded therapeutic responses with crisis detection.",
        tags: ["NLP", "RAG", "Emotion AI"],
        previewSlot: true,
        link: "https://drive.google.com/file/d/1I0kQoB0unWK1brZBGffkdRK6zHfcFp_R/view?usp=sharing",
      },
    ],
  },
];

export default function Research() {
  return (
    <section id="research" className="relative">
      {/* Section header */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 pt-8 md:pt-14">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-widerx text-ink/55">
                What I&rsquo;m working on
              </span>
              <span className="inline-block h-px w-14 bg-ink/40" />
            </div>
            <h2 className="font-display text-[42px] md:text-[64px] leading-[1] tracking-tight text-ink">
              A short menu.
              <br />
              <em className="italic text-rust">On purpose.</em>
            </h2>
          </div>
          <div className="max-w-sm text-[13px] text-inkSoft leading-relaxed">
            Below is roughly what&rsquo;s in the notebook — the papers, the
            reviews, the private experiments. Each entry has room for a live
            preview link once the artefact is public.
          </div>
        </div>
      </div>

      {/* Menu columns */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-10 md:mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
          {columns.map((col) => (
            <div key={col.label}>
              <div className="flex items-center gap-3 mb-1">
                <BeakerIcon className="w-6 h-6" />
                <div className="text-[10px] uppercase tracking-widerx text-ink/60">
                  {col.kicker}
                </div>
              </div>
              <h3 className="font-display text-[28px] md:text-[32px] leading-none text-ink mt-1 mb-6">
                {col.label}
              </h3>

              <ul className="space-y-8">
                {col.items.map((item) => (
                  <li key={item.title} className="group">
                    <div className="flex items-baseline gap-2">
                      <h4 className="font-display text-[19px] md:text-[20px] text-ink leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-[13px] italic text-rustDeep mt-1">
                      {item.subtitle}
                    </p>
                    <p className="text-[13px] text-inkSoft leading-relaxed mt-3">
                      {item.note}
                    </p>
                    <div className="text-[10px] uppercase tracking-widerx text-ink/55 mt-3">
                      {item.venue}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] uppercase tracking-widerx text-ink/70 border border-ink/25 px-2 py-1"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Preview slot */}
                    <PreviewSlot link={item.link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Footnote / small ledger row */}
      <div className="mx-auto max-w-6xl px-6 md:px-10 mt-14 md:mt-20">
        <div className="border-t border-b border-ink/15 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-widerx text-ink/60">
          <span>Papers, not press releases · read the ones you want</span>
          <span className="font-hand normal-case tracking-normal text-[15px] text-rust">
            preview links land here as they go live →
          </span>
        </div>
      </div>
    </section>
  );
}

function PreviewSlot({ link, isPeerReviewed }) {
  const linkText = isPeerReviewed ? "View publication" : "View research work";

  return (
    <a
      href={link || "#"}
      target={link ? "_blank" : undefined}
      rel={link ? "noopener noreferrer" : undefined}
      className="mt-4 block dashed-frame border border-ink/20 p-4 group-hover:border-rust transition-colors"
      aria-label={link ? linkText : "Preview link — coming soon"}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] uppercase tracking-widerx text-ink/60">
            {link ? "Read" : "Preview"}
          </div>
          <div className="text-[13px] text-ink mt-1">
            {link ? linkText : "Available soon"}
          </div>
        </div>
        <Arrow className="w-10 h-4" />
      </div>
    </a>
  );
}
