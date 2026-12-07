import { FaPhone } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";

export function Footer() {
  return (
    <footer className="bg-deep-navy text-light-on-primary py-gutter-xl pb-24 md:pb-gutter-xl">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        {/* slogan */}
        <div className="flex items-end flex-col gap-gutter-sm">
          <span className="font-headline text-title-lg">
            SAVE LIFE | انقذ حياة
          </span>
          <div className="flex items-center gap-2 hover:text-green-500 transition-colors text-sm">
            <a href="tel:0123456789" dir="ltr">
              +01023456789
            </a>
            <FaPhone className="text-md" />
          </div>

          <div className="flex items-center gap-2 hover:text-blue-400 transition-colors text-sm">
            <a href="mailto:savelife@gmail.com">savelife@gmail.com</a>
            
            <IoIosMail className="text-xl" />
          </div>
        </div>


        {/* copy rights */}
        <p className="font-body text-body-sm text-sky-blue">
          © 2026 أكاديمية SAVE LIFE للتوعية الطبية والإسعافات الأولية. جميع
          الحقوق محفوظة.
        </p>

        {/* About developer */}
        <a href="https://hazem-div.vercel.app/" target="_blank">
          <div
            dir="ltr"
            className="group relative inline-flex items-center gap-gutter-sm overflow-hidden rounded-full border border-sky-blue/25 bg-white/5 px-gutter-md py-gutter-xs backdrop-blur-sm transition-all duration-surface-enter ease-surface-enter hover:-translate-y-0.5 hover:border-sky-blue/60 hover:bg-white/10 hover:shadow-[0_6px_22px_rgba(152,210,235,0.22)]">
            {/* Subtle light sweep on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />

            <span className="font-body text-body-sm text-sky-blue/85 transition-colors duration-state-change group-hover:text-white">
              Developed by
            </span>

            <span
              aria-hidden="true"
              className="h-3.5 w-px bg-sky-blue/30 transition-colors duration-state-change group-hover:bg-sky-blue/70"
            />

            <span className="relative font-headline text-label-md bg-gradient-to-r from-sky-blue via-white to-mint-teal bg-clip-text text-transparent animate-text-shimmer">
              Hazem Mahmoud
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-gradient-to-r from-sky-blue to-mint-teal transition-all duration-300 ease-out group-hover:w-full"
              />
            </span>
          </div>
        </a>
      </div>
    </footer>
  );
}
