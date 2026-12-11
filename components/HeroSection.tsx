import Image from "next/image";
import { MdOutlineChat } from "react-icons/md";
import { AiFillHeart } from "react-icons/ai";
import { BsFillBagPlusFill } from "react-icons/bs";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-light-surface pt-gutter-xl pb-section-sm md:py-section-lg">
      {/* Organic Wave Background Accent */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 opacity-60"
        aria-hidden="true">
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto">
          <path
            d="M0 140C240 60 480 200 720 130C960 60 1200 180 1440 100V220H0V140Z"
            fill="#EBF6FA"
          />
          <path
            d="M0 170C300 110 600 210 900 150C1140 100 1320 160 1440 140V220H0V170Z"
            fill="#A8DADC"
            fillOpacity="0.35"
          />
          <path
            d="M0 195C360 165 720 225 1080 180C1260 158 1380 185 1440 195"
            stroke="#DFC298"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 items-center gap-gutter-xl">
        {/* Right Column: Headline, Subheadline, Primary WhatsApp CTA */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs">
            {/* <MaterialIcon name="favorite" className="text-label-md" filled /> */}
            <span>
              <AiFillHeart />
            </span>
            <span className="font-body text-label-sm">
              توعية بالحالات الطبية الطارئة
            </span>
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-deep-navy text-balance">
            في الحالات الطبية الطارئة.. أول لحظات هي اللحظات الفارقة بين الحياة
            والموت! هل أنت مستعد؟
          </h1>
          <p className="font-body text-body-lg text-deep-teal max-w-prose text-pretty">
            <span className="font-body text-body-lg text-deep-teal max-w-prose text-pretty">
              الحالات الطبية الطارئة قد تحدث في أي لحظة، و معرفتك بالمعلومات
              الصحية قد تساعد في إنقاذ حياة من تحب.{" "}
            </span>
            تعلّم كيفية التعرّف على أنواع الحالات الطبية الطارئة، وفهم علاماتها،
            والتصرف الصحيح عند حدوثها، وتجنب الأخطاء الشائعة التي قد تعرّض حياة
            من تحب للخطر.
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
            <a
              href="#whatsapp-community"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-xl py-gutter-md shadow-md hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change">
              <span className="text-title-lg">
                <MdOutlineChat />
              </span>
              <span className="font-headline text-label-lg">
                احجز مكانك في الويبينار المجاني للحالات الطبية الطارئة{" "}
              </span>
            </a>

            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-gutter-xs rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-deep-navy px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change">
              <span className="font-headline text-label-lg">
                استكشف الدورات المعتمدة
              </span>
            </a>
          </div>
        </div>

        {/* Left Column: Warm Empathetic Illustration */}
        <div className="lg:col-span-5">
          <div className="relative rounded-2xl bg-light-surface-container-lowest p-gutter-sm border border-sky-blue shadow-md">
            <Image
              src="/Images/Hero.jpeg"
              alt="أم تحتضن وتطمئن طفلتها في موقف إسعافات أولية دافئ"
              width={512}
              height={382}
              priority
              className="w-full h-auto rounded-xl object-cover"
            />
            {/* Floating Medical Reassurance Pill */}
            <div className="absolute -bottom-4 right-gutter-md bg-light-surface-container-lowest border border-sand-gold rounded-full px-gutter-md py-gutter-xs shadow-sm flex items-center gap-gutter-xs">
              <span className="text-emergency-red text-title-md">
                <BsFillBagPlusFill />
              </span>
              <span className="font-body text-label-sm text-deep-navy">
                معرفة بسيطة تنقذ حياة من تحب
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
