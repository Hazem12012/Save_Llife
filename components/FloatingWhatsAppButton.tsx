import { MdOutlineChat } from "react-icons/md";

export function FloatingWhatsAppButton() {
  return (
    <a
      href="#whatsapp-community"
      aria-label="انضم لجروب الواتساب"
      className="fixed bottom-gutter-lg left-gutter-lg z-50 md:hidden inline-flex items-center gap-gutter-xs rounded-full bg-whatsapp-green text-on-whatsapp px-gutter-lg py-gutter-md shadow-xl hover:opacity-90 transition-opacity duration-state-change">
      <MdOutlineChat  className="text-title-lg" />
      <span className="font-headline text-label-md">واتساب</span>
    </a>
  );
}
