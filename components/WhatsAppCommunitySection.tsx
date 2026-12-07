import { COMMUNITY_BENEFITS, WHATSAPP_URL } from "@/data/landing-data";
import { MdOutlineChat, MdOutlineGroups } from "react-icons/md";
import { FaCircleCheck } from "react-icons/fa6";

export function WhatsAppCommunitySection() {
  return (
    <section id="whatsapp-community" className="py-section-sm bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
        <div className="bg-sky-tint rounded-2xl p-gutter-xl md:p-section-sm border border-sky-blue grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-headline text-label-md text-deep-teal">
                مجتمع التوعية المجاني
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
                ماذا ستستفيد داخل جروب الواتساب؟
              </h2>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {COMMUNITY_BENEFITS.map((benefit) => (
                <li
                  key={benefit.id}
                  className="bg-light-surface-container-lowest rounded-md p-gutter-md flex items-start gap-gutter-sm border border-light-outline-variant">
                  <FaCircleCheck className="text-whatsapp-green text-title-lg shrink-0" />
                  <div>
                    <h3 className="font-headline text-title-md text-deep-navy">
                      {benefit.title}
                    </h3>
                    <p className="font-body text-body-sm text-deep-teal">
                      {benefit.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-light-surface-container-lowest rounded-xl p-gutter-xl border border-light-outline-variant shadow-sm flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-tertiary-container text-light-on-tertiary-container flex items-center justify-center">
              <MdOutlineGroups className="text-headline-lg" />
            </div>
            <h3 className="font-headline text-headline-md text-deep-navy">
              انضم لأكثر من 4,500 أسرة
            </h3>
            <p className="font-body text-body-md text-deep-teal text-pretty">
              ابدأ بتعلم أساسيات إنقاذ الحياة مجاناً عبر جروب الواتساب الرسمي
              لأكاديمية SAVE LIFE.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-lg py-gutter-md shadow-md hover:opacity-90 transition-opacity duration-state-change ease-state-change">
              <span className="text-title-md">
                <MdOutlineChat />
              </span>{" "}
              <span className="font-headline text-label-lg">
                انضم مجاناً عبر واتساب الآن
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
