export default function Footer() {
  return (
    <footer className="mt-24 md:mt-32 border-t border-ink/15">
      <div className="mx-auto max-w-6xl px-6 md:px-10 py-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
        <div>
          <div className="font-display text-[24px] italic text-ink">
            Aayush Adhikari
          </div>
          <div className="text-[12px] text-inkSoft mt-1">
            Kathmandu, Nepal · Research candidate, applied ML
          </div>
        </div>
        <div className="text-[10px] uppercase tracking-widerx text-ink/55 leading-relaxed md:text-right">
          Built by hand · watercolor by hand · brewed with too much coffee
          <br />
          © {new Date().getFullYear()} — Anything left after 1pm goes to
          curiosity.
        </div>
      </div>
    </footer>
  );
}
