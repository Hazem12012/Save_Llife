import { FAQ_ITEMS } from "@/data/landing-data";
import { MdExpandMore } from "react-icons/md";

export function FaqSection() {
  return (
    <section
      id="faq"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low">
      <div className="max-w-3xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="text-center flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
            الأسئلة الشائعة
          </h2>
          <p className="font-body text-body-md text-deep-teal">
            إجابات سريعة حول الدورات والشهادات والانضمام لمجتمع الواتساب.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-md">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.id}
              className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-lg"
              open={item.defaultOpen}>
              <summary className="flex items-center justify-between gap-gutter-md cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                <span className="font-body text-title-md text-deep-navy">
                  {item.question}
                </span>

                <MdExpandMore className="text-deep-teal transition-transform duration-state-change group-open:rotate-180 shrink-0" />
              </summary>
              <div className="pt-gutter-md mt-gutter-md border-t border-light-outline-variant">
                <p className="font-body text-body-md text-deep-teal">
                  {item.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
