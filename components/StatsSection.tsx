import { STATS_ITEMS } from "@/data/landing-data";

export function StatsSection() {
  return (
    <section className="py-section-sm bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {STATS_ITEMS.map((stat) => (
            <article
              key={stat.id}
              className="h-full bg-light-surface-container-lowest rounded-md p-gutter-lg border border-light-outline-variant shadow-sm flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-md">
                <div className="w-12 h-12 rounded-full bg-light-secondary-container text-emergency-red flex items-center justify-center shrink-0">
                  <span className="text-headline-md">
                    <stat.icon />
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-deep-navy">
                    {stat.title}
                  </h2>
                  <p className="font-body text-label-md text-emergency-red tabular-nums">
                    {stat.metric}
                  </p>
                </div>
              </header>
              <p className="font-body text-body-md text-deep-teal text-pretty">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
