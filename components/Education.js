import PortraitGrad from "@/components/portraits/PortraitGrad";
import { BookIcon } from "@/components/decorations/Doodles";

export default function Education() {
  return (
    <section id="education" className="relative mt-24 md:mt-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-start">
          {/* Portrait */}
          <div className="md:col-span-5">
            <div className="relative mx-auto max-w-[380px]">
              <div className="absolute -inset-4 bg-paperDeep/50 rotate-[2deg] border border-ink/10" />
              <div className="relative bg-paperDeep/40 p-4 border border-ink/15 -rotate-[1deg]">
                <PortraitGrad className="w-full h-auto" />
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-widerx text-ink/60">
                  <span>Bhubaneswar · Convocation</span>
                  <span>May 2025</span>
                </div>
              </div>
              <div className="absolute -top-4 -left-6 -rotate-[7deg]">
                <span className="font-hand text-[24px] text-rust">
                  four years of
                </span>
                <br />
                <span className="font-hand text-[24px] text-rust ml-4">
                  paper &amp; PSO ✦
                </span>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-widerx text-ink/55">
                Where the wiring got done
              </span>
              <span className="inline-block h-px w-14 bg-ink/40" />
            </div>
            <h2 className="font-display text-[42px] md:text-[60px] leading-[1] tracking-tight text-ink">
              Two schools,
              <br />
              <em className="italic text-rust">one long apprenticeship.</em>
            </h2>

            <div className="mt-10 space-y-8">
              <EduRow
                degree="B.Tech · Computer Science Engineering"
                where="C. V. Raman Global University, Bhubaneswar, India"
                when="Oct 2021 — May 2025"
                score="CGPA 8.93 / 10.00"
                note="Awarded the COMPEX Scholarship (Government of India · EDCIL) — fully funded undergraduate study with a monthly stipend."
              />
              <EduRow
                degree="Class 12 · Higher Secondary"
                where="Southwestern School, Kathmandu, Nepal"
                when="—"
                score="GPA 3.71 / 4.00"
                note="Also awarded a scholarship for +2 studies."
              />
            </div>

            {/* Achievements strip */}
            <div className="mt-14 border-t border-ink/15 pt-8">
              <div className="flex items-center gap-3 mb-6">
                <BookIcon className="w-6 h-6" />
                <span className="text-[11px] uppercase tracking-widerx text-rust">
                  Achievements &amp; certificates
                </span>
              </div>

              <ul className="space-y-4">
                <MenuRow
                  title="COMPEX Scholarship — Government of India"
                  meta="2021 – 2025 · Fully funded"
                  right="EDCIL"
                />
                <MenuRow
                  title="Higher Secondary Scholarship"
                  meta="Merit-based, +2"
                  right="Nepal"
                />
                <MenuRow
                  title="IBM · Exploratory Data Analysis for ML"
                  meta="Certificate"
                  right="IBM"
                />
                <MenuRow
                  title="IBM · Supervised Learning — Regression"
                  meta="Certificate"
                  right="IBM"
                />
                <MenuRow
                  title="IBM · Supervised Learning — Classification"
                  meta="Certificate"
                  right="IBM"
                />
                <MenuRow
                  title="IBM · Unsupervised Machine Learning"
                  meta="Certificate"
                  right="IBM"
                />
                <MenuRow
                  title="CNNs with TensorFlow — Basics"
                  meta="Certificate"
                  right="Coursework"
                />
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EduRow({ degree, where, when, score, note }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 border-t border-ink/10 pt-6">
      <div className="md:col-span-8">
        <div className="font-display text-[22px] md:text-[24px] text-ink leading-tight">
          {degree}
        </div>
        <div className="text-[13px] text-inkSoft mt-1">{where}</div>
        <p className="text-[13.5px] text-inkSoft leading-relaxed mt-3">
          {note}
        </p>
      </div>
      <div className="md:col-span-4 md:text-right">
        <div className="text-[11px] uppercase tracking-widerx text-ink/55">
          {when}
        </div>
        <div className="font-display text-[22px] text-rust mt-1">{score}</div>
      </div>
    </div>
  );
}

function MenuRow({ title, meta, right }) {
  return (
    <li className="flex items-baseline gap-2">
      <div>
        <div className="text-[15px] text-ink leading-tight font-display">
          {title}
        </div>
        <div className="text-[11.5px] italic text-inkSoft">{meta}</div>
      </div>
      <span className="leader" />
      <span className="text-[11px] uppercase tracking-widerx text-ink/60">
        {right}
      </span>
    </li>
  );
}
