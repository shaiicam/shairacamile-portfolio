import { Reveal } from "@/components/site/reveal";
import { experience, stats } from "@/lib/portfolio-data";

export function AboutSection() {
  return (
    <section id="about" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal className="flex h-full flex-col gap-10">
              <div>
                <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-accent">
                  <span className="h-px w-8 bg-accent" />
                  About
                </div>
                <h2 className="mt-5 font-display text-[clamp(2rem,3.4vw,3.2rem)] leading-[0.98] tracking-[-0.02em] text-foreground">
                  Design as a form of <em className="italic">editing</em>.
                </h2>
                <p className="mt-6 text-[14.5px] leading-[1.75] text-muted-foreground">
                  I work at the seam between design and engineering — close enough to the code that
                  the details survive the handoff, close enough to the research that the details
                  matter.
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Off-screen
                </p>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
                  Bookbinding, long-distance running, and a sourdough starter older than my career.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={80}>
              <p className="font-display text-[clamp(1.4rem,2.3vw,2.1rem)] leading-[1.35] tracking-[-0.01em] text-foreground">
                Most software is loud because nobody was willing to cut anything. My job is to find
                the one thing a screen is for, build everything else around it, and then remove the
                rest — usually in that order, usually three times.
              </p>
            </Reveal>

            <Reveal delay={140}>
              <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="bg-background px-5 py-6">
                    <dt className="font-display text-3xl leading-none text-foreground">
                      {stat.value}
                    </dt>
                    <dd className="mt-2 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-12">
                <div className="flex items-center justify-between border-b border-border pb-3 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  <span>Experience</span>
                  <span>2016 — Present</span>
                </div>
                <ul className="divide-y divide-border">
                  {experience.map((job) => (
                    <li
                      key={`${job.company}-${job.period}`}
                      className="group grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <span className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground sm:col-span-3">
                        {job.period}
                      </span>
                      <span className="text-sm text-foreground sm:col-span-3">{job.role}</span>
                      <span className="font-display text-lg text-foreground sm:col-span-3">
                        {job.company}
                      </span>
                      <span className="text-[12px] leading-relaxed text-muted-foreground sm:col-span-3 sm:text-right">
                        {job.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
