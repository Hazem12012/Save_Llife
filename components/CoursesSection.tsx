import { COURSES, WHATSAPP_URL } from "@/data/landing-data";
import { MdOutlineChat } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";

export function CoursesSection() {
  return (
    <section
      id="courses"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-sm max-w-2xl mx-auto">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
            دوراتنا التدريبية المعتمدة
          </h2>
          <p className="font-body text-body-md text-deep-teal text-pretty">
            برامج تدريبية عملية على دمى طبية متخصصة تمنحك المهارة اليدوية
            والشهادة المعتمدة.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className={`h-full bg-light-surface-container-lowest rounded-lg p-gutter-lg border flex flex-col justify-between gap-gutter-lg ${
                course.featured
                  ? "border-sky-blue shadow-md"
                  : "border-light-outline-variant shadow-sm"
              }`}>
              <div className="flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-xs">
                  <span className="inline-flex items-center gap-gutter-xs rounded-full bg-sky-tint text-deep-teal px-gutter-sm py-gutter-xs">
                    <FaRegClock />
                    <span className="font-body text-label-sm tabular-nums">
                      {course.duration}
                    </span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-light-tertiary-container text-light-on-tertiary-container px-gutter-sm py-gutter-xs">
                    <span className="font-body text-label-sm">تدريب عملي</span>
                  </span>
                  <span className="inline-flex items-center rounded-full bg-light-surface-container-low text-deep-navy px-gutter-sm py-gutter-xs border border-sand-gold">
                    <span className="font-body text-label-sm">
                      شهادة معتمدة
                    </span>
                  </span>
                </div>

                <h3 className="font-headline text-title-lg text-deep-navy">
                  {course.title}
                </h3>
                <p className="font-body text-body-md text-deep-teal text-pretty">
                  {course.description}
                </p>
              </div>

              <footer className="pt-gutter-md border-t border-light-outline-variant">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-md py-gutter-sm shadow-sm hover:opacity-90 transition-opacity duration-state-change ease-state-change">
                  <span className="text-title-md">
                    <MdOutlineChat />
                  </span>{" "}
                  <span className="font-headline text-label-lg">
                    احجز مقعدك أو استفسر عبر واتساب
                  </span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
