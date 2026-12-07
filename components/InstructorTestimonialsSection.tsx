import Image from "next/image";
import { TESTIMONIALS } from "@/data/landing-data";

export function InstructorTestimonialsSection() {
  return (
    <section className="py-section-sm md:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Instructor Credibility Block */}
        <div className="bg-light-surface-container-lowest rounded-2xl p-gutter-xl border border-light-outline-variant shadow-sm grid grid-cols-1 md:grid-cols-12 items-center gap-gutter-xl">
          <div className="md:col-span-4 flex justify-center">
            <Image
              src="/Images/Instructor.jpg"
              alt="حسام أخصائي طب الطوارئ ومدرب إسعافات أولية معتمد"
              width={1024}
              height={1024}
              className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-sky-blue shadow-sm"
            />
          </div>
          <div className="md:col-span-8 flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span className="inline-flex items-center rounded-full bg-sky-tint text-deep-teal px-gutter-md py-gutter-xs">
                <span className="font-body text-label-sm">إشراف طبي معتمد</span>
              </span>
              <span className="inline-flex items-center rounded-full bg-light-surface-container-low text-deep-navy px-gutter-md py-gutter-xs border border-sand-gold">
                <span className="font-body text-label-sm tabular-nums">
               +1 سنوات خبرة
                </span>
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              د. حسام ابو شعيشع 
            </h2>
            <p className="font-body text-title-md text-deep-teal">
              أخصائي طب الطوارئ ومدرب معتمد في الإنعاش القلبي الرئوي والإسعافات
              الأولية
            </p>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              درّب أكثر من 3,200 متدرب من الآباء والأمهات والمعلمين على المهارات
              العملية لإنقاذ الحياة بلغة واضحة بعيدة عن التعقيد الطبي.
            </p>
          </div>
        </div>

        {/* Student Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {TESTIMONIALS.map((testimonial) => (
            <article
              key={testimonial.id}
              className="h-full bg-light-surface-container-low rounded-lg p-gutter-lg border border-light-outline-variant flex flex-col justify-between gap-gutter-md"
            >
              <p className="font-body text-body-md text-deep-navy text-pretty">
                {testimonial.quote}
              </p>
              <footer className="flex items-center justify-between pt-gutter-sm border-t border-light-outline-variant">
                <span className="font-headline text-label-lg text-deep-navy">
                  {testimonial.author}
                </span>
                <span className="font-body text-label-sm text-deep-teal">
                  {testimonial.role}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
