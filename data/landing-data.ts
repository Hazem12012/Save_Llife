import { MdOutlineAir } from "react-icons/md";
import { BsFire } from "react-icons/bs";
import { FaHeartbeat } from "react-icons/fa";
import { IconType } from "react-icons";

export interface StatItem {
  id: string;
  icon: IconType;
  iconFilled?: boolean;
  title: string;
  metric: string;
  description: string;
}

export interface BlogPost {
  id: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  category: string;
  categoryClassName: string;
  readTime: string;
  title: string;
  excerpt: string;
  href: string;
}

export interface CommunityBenefit {
  id: string;
  title: string;
  description: string;
}

export interface CourseItem {
  id: string;
  duration: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const WHATSAPP_URL = "https://wa.me/";

export const STATS_ITEMS: StatItem[] = [
  {
    id: "choking",
    icon: MdOutlineAir,
    title: "الاختناق المفاجئ",
    metric: "أقل من 4 دقائق",
    description:
      "انسداد مجرى التنفس عند الأطفال أو البالغين يتطلب تدخلاً فورياً قبل أن يصل أي مسعف.",
  },
  {
    id: "burns",
    icon: BsFire,
    title: "الحروق المنزلية",
    metric: "70% داخل المنزل",
    description:
      "الوصفات الشعبية الخاطئة في الدقائق الأولى تضاعف عمق الحرق وتزيد خطر العدوى.",
  },
  {
    id: "cardiac-arrest",
    icon: FaHeartbeat,
    iconFilled: true,
    title: "توقف القلب المفاجئ",
    metric: "10% لكل دقيقة",
    description:
      "كل دقيقة تمر دون إنعاش قلبي رئوي (CPR) تقلل فرص النجاة بنسبة كبيرة قبل وصول الإسعاف.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "burns-mistakes",
    image: "/Images/Card_1.jpg",
    imageWidth: 512,
    imageHeight: 286,
    imageAlt: "تبريد الحروق بالماء الجاري الفاتر",
    category: "الحروق المنزلية",
    categoryClassName: "bg-coral-pink text-deep-navy",
    readTime: "قراءة 3 دقائق",
    title: "أخطاء شائعة عند التعامل مع الحروق",
    excerpt:
      "لماذا يمنع وضع معجون الأسنان أو الثلج على الحرق؟ وما المدة الصحيحة لتبريد الجلد بالماء الجاري.",
    href: "#whatsapp-community",
  },
  {
    id: "choking-response",
    image: "/Images/Card_2.png",
    imageWidth: 1376,
    imageHeight: 768,
    imageAlt: "إسعاف حالات الاختناق عند الأطفال",
    category: "طوارئ الأطفال",
    categoryClassName: "bg-sky-tint text-deep-teal",
    readTime: "قراءة 4 دقائق",
    title: "كيف تتصرف في حالات الاختناق",
    excerpt:
      "الفرق بين السعال الفعّال والاختناق الكامل، وخطوات الضربات الخمس على الظهر ومناورة هيمليك بأمان.",
    href: "#whatsapp-community",
  },
  {
    id: "first-aid-kit",
    image: "/Images/Card_3.jpg",
    imageWidth: 512,
    imageHeight: 286,
    imageAlt: "محتويات شنطة الإسعافات الأولية المنزلية",
    category: "تجهيز المنزل",
    categoryClassName:
      "bg-light-surface-container-low text-deep-navy border border-sand-gold",
    readTime: "قراءة 3 دقائق",
    title: "محتويات شنطة الإسعافات الأولية",
    excerpt:
      "قائمة عملية بالأدوات الضرورية التي يجب توفرها في كل منزل وسيارة مع طريقة حفظها ومراجعة صلاحيتها.",
    href: "#whatsapp-community",
  },
];

export const COMMUNITY_BENEFITS: CommunityBenefit[] = [
  {
    id: "weekly-guides",
    title: "أدلة طوارئ أسبوعية",
    description: "ملخصات مركزة في دقيقتين لخطوات التصرف السريع في الطوارئ.",
  },
  {
    id: "direct-qa",
    title: "أسئلة وإجابات مباشرة",
    description: "تواصل مباشر مع مدربين وأخصائيين للرد على استفسارات أسرتك.",
  },
  {
    id: "calm-content",
    title: "محتوى هادئ بدون إزعاج",
    description: "نلتزم بنشر المحتوى الطبي المفيد فقط دون رسائل عشوائية.",
  },
  {
    id: "early-discounts",
    title: "خصومات حجز مبكر",
    description:
      "أولوية التسجيل وخصومات خاصة لأعضاء الجروب في الدورات المعتمدة.",
  },
];

export const COURSES: CourseItem[] = [
  {
    id: "cpr",
    duration: "4 ساعات",
    title: "الإنعاش القلبي الرئوي CPR",
    description:
      "تطبيق عملي مكثف على إنعاش القلب والتنفس للبالغين والأطفال واستخدام جهاز الصدمات الآلي AED.",
  },
  {
    id: "pediatric-family",
    duration: "6 ساعات",
    title: "إسعافات الأطفال والأسرة",
    description:
      "مصممة للآباء والأمهات للتعامل مع الاختناق، التشنج الحراري، التسمم، السقوط، والحروق المنزلية.",
    featured: true,
  },
  {
    id: "comprehensive",
    duration: "12 ساعة",
    title: "الإسعافات الأولية الشاملة",
    description:
      "برنامج متكامل يغطي النزيف، الكسور، الصدمات، الحروق، الغرق، وحالات الطوارئ القلبية والتنفسية.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "sara",
    quote:
      "«بعد حضور دورة إسعافات الأطفال بأسبوعين، شرقت ابنتي بقطعة طعام، وبفضل الله ثم التدريب العملي تصرفت بهدوء خلال ثوانٍ.»",
    author: "سارة محمود",
    role: "أم لطفلين",
  },
  {
    id: "ahmed",
    quote:
      "«أسلوب الشرح مبسط جداً والتطبيق العملي على الدمى أزال رهبة الموقف تماماً. جروب الواتساب أيضاً كنز معلومات أسبوعي.»",
    author: "أحمد عبد الرحمن",
    role: "معلم تربية رياضية",
  },
  {
    id: "nourhan",
    quote:
      "«استلمت الشهادة المعتمدة في نفس اليوم، وتعلمت أخيراً الفرق بين التصرف الصحيح والخاطئ في الحروق والنزيف.»",
    author: "نورهان طارق",
    role: "خريجة دورة الشاملة",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "medical-background",
    question: "هل يشترط وجود خلفية طبية للتسجيل في الدورات؟",
    answer:
      "لا يشترط أي خلفية طبية مسبقة؛ جميع الدورات مصممة بلغة مبسطة وتطبيق عملي يناسب الآباء والأمهات وجميع أفراد الأسرة.",
    defaultOpen: true,
  },
  {
    id: "certified-certificate",
    question: "هل يحصل المتدرب على شهادة معتمدة بعد الدورة؟",
    answer:
      "نعم، يحصل كل متدرب يجتاز التطبيق العملي على شهادة إتمام معتمدة من أكاديمية SAVE LIFE.",
  },
  {
    id: "whatsapp-free",
    question: "هل الانضمام إلى جروب الواتساب مجاني بالكامل؟",
    answer:
      "نعم، مجتمع التوعية على واتساب مجاني بالكامل ويقدم نصائح أسبوعية ومحتوى إنقاذ حياة موثوقاً دون أي التزام.",
  },
];
