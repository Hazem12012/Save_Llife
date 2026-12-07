import logo from "../public/Images/Logo.jpg"
import Image from "next/image";
import { MdOutlineChat } from "react-icons/md";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-gutter-sm flex items-center justify-between gap-gutter-md">
        {/* Brand Logo (Right in RTL) */}
        <a href="#top" className="flex items-center gap-gutter-sm shrink-0">
          {/* <svg
            className="w-10 h-10 shrink-0"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M32 10C22 10 14 17.5 14 27C14 35.5 20.5 42.5 29.5 45.5L32 46.5V10Z"
              fill="#133C55"
            />
            <path
              d="M32 10C42 10 50 17.5 50 27C50 35.5 43.5 42.5 34.5 45.5L32 46.5V10Z"
              fill="#D92B2B"
            />
            <path
              d="M18 28H24L27.5 20L32 36L36 24L39 28H46"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20 46C24 51.5 31 54 39 52C44 50.8 48 47.5 50 44"
              stroke="#133C55"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg> */}
          <Image src={logo} alt="Save Life Logo" width={50} height={50} />
          <div className="flex flex-col">
            <div className="flex items-center gap-gutter-xs">
              <span className="font-headline text-title-lg text-deep-navy">
                انقذ حياة
              </span>
              <span className="text-deep-teal">|</span>
              <span className="font-headline text-label-md text-deep-teal">
                SAVE LIFE
              </span>
            </div>
            <span className="font-body text-label-sm text-light-on-surface-variant hidden sm:block">
              الحالات الطبية الطارئة والإسعافات الأولية
            </span>
          </div>
        </a>

        {/* Single Compact WhatsApp CTA (Left in RTL) */}
        <a
          href="#whatsapp-community"
          className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-md md:px-gutter-lg py-gutter-sm shadow-sm hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change shrink-0">
          <span className="text-title-md">
            <MdOutlineChat />
          </span>
          <span className="font-headline text-label-md">
            انضم لجروب الواتساب
          </span>
        </a>
      </div>
    </header>
  );
}
