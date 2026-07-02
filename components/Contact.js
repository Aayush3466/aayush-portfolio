import PortraitArms from "@/components/portraits/PortraitArms";
import { Feather, StarBurst } from "@/components/decorations/Doodles";

const channels = [
  {
    label: "Email",
    value: "ayushadhikari3466@gmail.com",
    href: "mailto:ayushadhikari3466@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/aayush-adhikari",
    href: "https://www.linkedin.com/in/aayush-adhikari-a78040237/",
  },
  {
    label: "GitHub",
    value: "github.com/aayushadhikari",
    href: "https://github.com/Aayush3466",
  },
  {
    label: "Google Scholar",
    value: "Author profile",
    href: "https://scholar.google.com/citations?user=AMhOZS8AAAAJ&hl=en",
  },
];

const cvLink =
  "https://drive.google.com/file/d/1Ea6_kyrKtCPmepQfWwPMLAMm_snFXMlT/view?usp=sharing";

export default function Contact() {
  return (
    <section id="contact" className="relative mt-24 md:mt-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14 items-center">
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[11px] uppercase tracking-widerx text-ink/55">
                Small door · you&rsquo;ll smell it first
              </span>
              <span className="inline-block h-px w-14 bg-ink/40" />
            </div>

            <h2 className="font-display text-[46px] md:text-[76px] leading-[0.98] tracking-tight text-ink">
              Let&rsquo;s make
              <br />
              <em className="italic text-rust">something honest.</em>
            </h2>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-inkSoft">
              If you&rsquo;re running a lab, hiring for an RA seat, reviewing
              PhD applications, or just want a second reader for a paper —
              I&rsquo;d love to hear from you. I read every message.
            </p>

            {/* Menu-style contact list */}
            <ul className="mt-10 border-t border-ink/15">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-ink/15">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      c.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-baseline gap-3 py-4 group"
                  >
                    <span className="text-[11px] uppercase tracking-widerx text-ink/60 w-24 md:w-32">
                      {c.label}
                    </span>
                    <span className="font-display text-[18px] md:text-[22px] text-ink group-hover:text-rust transition-colors">
                      {c.value}
                    </span>
                    <span className="leader" />
                    <span className="text-[11px] uppercase tracking-widerx text-rust opacity-0 group-hover:opacity-100 transition-opacity">
                      Open →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {/* CV link */}
            <a
              href={cvLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 dashed-frame border border-ink/20 p-4 flex items-center justify-between hover:border-rust transition-colors"
            >
              <div>
                <div className="text-[10px] uppercase tracking-widerx text-ink/60">
                  Download
                </div>
                <div className="text-[14px] text-ink mt-1">Full CV · PDF</div>
              </div>
              <span className="font-hand text-[22px] text-rust">view →</span>
            </a>
          </div>

          {/* Arms open portrait */}
          <div className="md:col-span-5 order-1 md:order-2 relative">
            <div className="relative mx-auto max-w-[460px]">
              <div className="absolute -inset-4 bg-paperDeep/50 -rotate-[2deg] border border-ink/10" />
              <div className="relative bg-paperDeep/40 p-4 border border-ink/15 rotate-[1.5deg]">
                <PortraitArms className="w-full h-auto" />
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-widerx text-ink/60">
                  <span>Field notebook · Postcard</span>
                  <span>№ 003</span>
                </div>
              </div>
              <div className="absolute -top-6 right-0 rotate-[6deg]">
                <span className="font-hand text-[24px] text-rust">
                  come by today ✦
                </span>
              </div>
              <div className="absolute -bottom-6 -left-6 -rotate-[6deg] flex items-center gap-2">
                <Feather className="w-8 h-14" />
                <StarBurst className="w-8 h-8" color="#5a6d3f" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
