import { STATS_ITEMS } from "@/data/landing-data";
import { FaPlayCircle } from "react-icons/fa";

export function StatsSection() {
  return (
    <section
      id="stats-video"
      className="py-section-sm md:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          {/* Right Column in RTL: Section Intro & Key Emergency Stats */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col items-start gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs rounded-full bg-sky-tint text-deep-teal px-gutter-md py-gutter-xs border border-sky-blue/60">
                <FaPlayCircle className="text-emergency-red shrink-0" />
                <span className="font-body text-label-sm">
                  الدقائق الأولى تصنع الفارق
                </span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                أرقام وحقائق توضّح أهمية التدخل السريع
              </h2>
              <p className="font-body text-body-md text-deep-teal max-w-prose text-pretty">
                تعرّف من خلال الفيديو التوضيحي والإحصائيات التالية على أخطر
                الحالات الطبية الطارئة التي تتطلب معرفة وتدخلاً سريعاً قبل وصول
                سيارة الإسعاف.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md">
              {STATS_ITEMS.map((stat) => (
                <article
                  key={stat.id}
                  className="bg-light-surface-container-lowest rounded-md p-gutter-lg border border-light-outline-variant shadow-sm flex flex-col sm:flex-row sm:items-center gap-gutter-md">
                  <div className="flex items-center gap-gutter-md shrink-0">
                    <div className="w-12 h-12 rounded-full bg-light-secondary-container text-emergency-red flex items-center justify-center shrink-0">
                      <span className="text-headline-md">
                        <stat.icon />
                      </span>
                    </div>
                    <div className="min-w-[140px]">
                      <h3 className="font-headline text-title-lg text-deep-navy">
                        {stat.title}
                      </h3>
                      <p className="font-body text-label-md text-emergency-red tabular-nums">
                        {stat.metric}
                      </p>
                    </div>
                  </div>
                  <p className="font-body text-body-md text-deep-teal text-pretty">
                    {stat.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Left Column in RTL: Portrait Video Player (section_3.mp4) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[340px] rounded-2xl bg-light-surface-container-lowest p-gutter-sm border border-sky-blue shadow-md flex flex-col gap-gutter-sm">
              <video
                controls
                playsInline
                preload="metadata"
                aria-label="فيديو توضيحي عن الحالات الطبية الطارئة"
                className="w-full aspect-[478/850] rounded-xl bg-deep-navy ">
                <source src="/Images/section_3.mp4" type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
