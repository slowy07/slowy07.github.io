import { GEAR } from "../data/portfolio";

export default function Gear() {
  return (
    <section id="gear" aria-labelledby="gear-heading" className="border-b-2 border-[var(--line)]">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border border-[var(--line)] bg-[var(--bg)] p-6">
          <div>
            <p className="label-mono mb-3 text-[var(--blue)]">05 / Setup</p>
            <h2 id="gear-heading" className="headline text-4xl text-[var(--fg)] sm:text-5xl">
              Gear / Specs
            </h2>
          </div>
          <p className="label-mono max-w-xs text-right">Hardware, software, daily drivers</p>
        </div>

        <div className="mb-4 grid gap-4 md:grid-cols-5">
          <figure className="panel-cut group relative flex flex-col overflow-hidden md:col-span-3">
            <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[var(--line)] bg-[var(--surface)] md:aspect-auto md:min-h-[320px] md:flex-1">
              <img
                src="/photo1.png"
                alt="Riced ThinkPad setup with terminal and tiling layout on screen"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(20,27,30,0.7), rgba(20,27,30,0) 55%), linear-gradient(135deg, rgba(103,176,232,0.12), rgba(196,127,213,0.08))",
                }}
              />
              <span className="stamp absolute left-3 top-3 bg-[rgba(20,27,30,0.8)]">Setup 01</span>
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg)]">Daily driver</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--cyan)]">ThinkPad / Linux</span>
            </figcaption>
          </figure>

          <figure className="panel-cut group relative flex flex-col overflow-hidden md:col-span-2">
            <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[var(--line)] bg-[var(--surface)] md:aspect-auto md:min-h-[320px] md:flex-1">
              <img
                src="/photo2.png"
                alt="Close-up of ThinkPad keyboard"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(20,27,30,0.7), rgba(20,27,30,0) 55%), linear-gradient(135deg, rgba(229,199,107,0.12), rgba(229,116,116,0.08))",
                }}
              />
              <span className="stamp absolute left-3 top-3 bg-[rgba(20,27,30,0.8)]">Setup 02</span>
            </div>
            <figcaption className="flex items-center justify-between gap-3 px-4 py-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--fg)]">Keyboard</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--yellow)]">Thock</span>
            </figcaption>
          </figure>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {GEAR.map((group, gi) => {
            const accent = ["var(--cyan)", "var(--yellow)", "var(--green)", "var(--magenta)", "var(--red)", "var(--blue)"][gi % 6];
            return (
              <div key={group.gear} className="panel p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: accent }}>
                  {group.gear}
                </p>
                <ul className="mt-4 grid gap-3">
                  {group.gearList.map((item) => (
                    <li key={item.item} className="border-t border-[var(--line)] pt-3">
                      <p className="text-sm font-medium text-[var(--fg)]">{item.item}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{item.desc}</p>
                      {item.type && item.type.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {item.type.map((t) => (
                            <span key={t} className="border border-[var(--line)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
