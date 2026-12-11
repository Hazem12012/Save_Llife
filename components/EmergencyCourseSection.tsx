"use client";

import Image from "next/image";
import { useRef } from "react";
import { EMERGENCY_COURSE_MODULES, WHATSAPP_URL } from "@/data/landing-data";
import { AiFillHeart } from "react-icons/ai";
import { FaCircleCheck } from "react-icons/fa6";
import { IoArrowBack, IoArrowForward } from "react-icons/io5";
import { MdOutlineChat } from "react-icons/md";

const COURSE_HIGHLIGHTS = [
  "5 أقسام عملية متدرجة",
  "بدون اشتراط خلفية طبية",
  "تطبيق عملي خطوة بخطوة",
  "مناسب لكل أفراد الأسرة",
];

export function EmergencyCourseSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "prev" | "next") => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollAmount = Math.min(360, container.clientWidth * 0.85);
    // In RTL containers, negative left scrolls forward (to the left).
    const delta = direction === "next" ? -scrollAmount : scrollAmount;
    container.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section
      id="course-overview"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        {/* Top Row: Emergency Awareness Text + Course Description + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          {/* Text & Course Description (Right in RTL) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs">
              <AiFillHeart className="shrink-0" />
              <span className="font-body text-label-sm">
                لماذا التعلّم الآن ضرورة لكل بيت؟
              </span>
            </span>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              الحالات الطبية الطارئة ممكن تحصل في أي وقت ولأي شخص!
            </h2>

            <div className="flex flex-col gap-gutter-sm font-body text-body-lg text-deep-teal max-w-prose text-pretty">
              <p>
                الحالات الطبية الطارئة ما بتفرقش بين كبير وصغير، طفل أو رضيع،
                أم أو أب، وممكن تحصل لأي حد موجود معاك في البيت، أو في مكان
                العمل، أو حتى في الشارع.
              </p>
              <p>
                ومن هنا بتيجي أهمية إننا نتعلم إزاي نتعرف على الحالة الطبية
                الطارئة من بداية ظهورها، وإزاي نفهم أعراضها ونتصرف معاها بشكل
                صحيح وفي الوقت المناسب، عشان نقدر نساعد ونحمي حياة من نحب.
              </p>
            </div>

            {/* Course Description Card */}
            <div className="w-full bg-light-surface-container-lowest rounded-xl p-gutter-lg border border-sky-blue shadow-sm flex flex-col gap-gutter-md mt-gutter-xs">
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-deep-navy">
                  عن الكورس: دليلك العملي للتعامل مع الحالات الطبية الطارئة
                </h3>
                <p className="font-body text-body-md text-deep-teal text-pretty">
                  كورس تدريبي وتوعوي متكامل يأخذك خطوة بخطوة لفهم أخطر الحالات
                  الطبية الطارئة؛ من التقييم الأولي للمصاب وأساسيات التدخل السريع،
                  مروراً بطوارئ التنفس والقلب والإصابات، وحتى السكتة الدماغية
                  وغيبوبة السكر والطوارئ البيئية — بأسلوب مبسّط يمكّنك من التصرف
                  بهدوء وثقة في الدقائق الحاسمة قبل وصول الإسعاف.
                </p>
              </div>

              <ul className="flex flex-wrap items-center gap-gutter-sm">
                {COURSE_HIGHLIGHTS.map((highlight) => (
                  <li
                    key={highlight}
                    className="inline-flex items-center gap-gutter-xs rounded-full bg-sky-tint text-deep-navy px-gutter-md py-gutter-xs border border-sky-blue/60">
                    <FaCircleCheck className="text-whatsapp-green text-label-md shrink-0" />
                    <span className="font-body text-label-sm">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Emergency Awareness Image (Left in RTL) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-light-surface-container-lowest p-gutter-sm border border-sky-blue shadow-md">
              <Image
                src="/Images/Emergency_Awareness.jpg"
                alt="أسرة تتعامل بسرعة مع حالة طبية طارئة بالمنزل مع إرشادات العلامات التحذيرية — كل دقيقة مهمة في إنقاذ الحياة"
                width={1024}
                height={576}
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Middle Row: Horizontal Scrollable Course Sections */}
        <div className="flex flex-col gap-gutter-lg pt-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-label-md text-emergency-red">
                محاور الكورس التدريبي
              </span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-deep-navy">
                ماذا ستتعلّم في أقسام الكورس؟
              </h3>
              <p className="font-body text-body-md text-deep-teal">
                تصفّح الأقسام أفقياً للتعرّف على أبرز الموضوعات والمهارات
                العملية في كل قسم.
              </p>
            </div>

            {/* Horizontal Scroll Controls */}
            <div className="flex items-center gap-gutter-sm self-end sm:self-auto">
              <button
                type="button"
                onClick={() => handleScroll("prev")}
                aria-label="السابق"
                className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-deep-navy hover:border-sky-blue hover:bg-sky-tint transition-colors duration-state-change flex items-center justify-center shadow-sm cursor-pointer">
                <IoArrowForward className="text-title-md" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll("next")}
                aria-label="التالي"
                className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-deep-navy hover:border-sky-blue hover:bg-sky-tint transition-colors duration-state-change flex items-center justify-center shadow-sm cursor-pointer">
                <IoArrowBack className="text-title-md" />
              </button>
            </div>
          </div>

          <div
            ref={scrollContainerRef}
            aria-label="أقسام كورس الحالات الطبية الطارئة"
            className="flex flex-row gap-gutter-lg overflow-x-auto snap-x snap-mandatory pb-gutter-md scroll-smooth [scrollbar-width:thin] [scrollbar-color:#98D2EB_transparent]">
            {EMERGENCY_COURSE_MODULES.map((module) => (
              <article
                key={module.id}
                className="w-[280px] sm:w-[310px] lg:w-[330px] shrink-0 snap-start bg-light-surface-container-lowest rounded-xl overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-md hover:border-sky-blue transition-all duration-state-change flex flex-col">
                <div className="bg-sky-tint">
                  <Image
                    src={module.image}
                    alt={module.imageAlt}
                    width={768}
                    height={1024}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span className="inline-flex items-center rounded-full bg-deep-navy text-light-on-primary px-gutter-md py-gutter-xs font-headline text-label-sm">
                      {module.sectionLabel}
                    </span>
                  </div>
                  <h4 className="font-headline text-title-lg text-deep-navy">
                    {module.title}
                  </h4>
                  <p className="font-body text-body-sm text-deep-teal text-pretty">
                    {module.description}
                  </p>
                  <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs mt-auto">
                    {module.topics.map((topic) => (
                      <span
                        key={topic}
                        className="inline-flex items-center rounded-full bg-light-surface-container-low text-deep-navy px-gutter-sm py-gutter-xs border border-sand-gold font-body text-label-sm">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* End of Section 2 Callout */}
        <div className="bg-light-surface-container-lowest rounded-2xl p-gutter-lg md:p-gutter-xl border border-sand-gold shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h3 className="font-headline text-headline-md text-deep-navy">
              وده مش كل اللي هنتعلمه! ❤️
            </h3>
            <p className="font-body text-body-lg text-deep-teal text-pretty">
              الموضوعات دي مجرد جزء من المحتوى، ولسه في حالات طبية طارئة
              وموضوعات كتير تانية هنتعرف عليها ونتعلم مع بعض.
            </p>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-xl py-gutter-md shadow-md hover:opacity-90 transition-opacity duration-state-change ease-state-change shrink-0">
            <span className="text-title-md">
              <MdOutlineChat />
            </span>
            <span className="font-headline text-label-lg">
              احجز مكانك في الكورس الآن
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
