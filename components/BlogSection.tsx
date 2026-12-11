import Image from "next/image";
import { BLOG_POSTS } from "@/data/landing-data";
import { IoArrowBack } from "react-icons/io5";

export function BlogSection() {
  return (
    <section
      id="blog"
      className="py-section-sm md:py-section-lg bg-light-surface-container-low">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              مدونة التوعية المجانية
            </h2>
            <p className="font-body text-body-md text-deep-teal max-w-prose">
              مقالات طبية قصيرة وعملية تساعدك على تصحيح المفاهيم الشائعة والتصرف
              بهدوء في الطوارئ اليومية.
            </p>
          </div>
          <a
            href="#whatsapp-community"
            className="inline-flex items-center gap-gutter-xs text-deep-navy hover:text-deep-teal transition-colors duration-state-change">
            <span className="font-headline text-label-lg">
              احصل على نصائح يومية
            </span>
            <IoArrowBack />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.href}
              className="h-full bg-light-surface-container-lowest rounded-lg overflow-hidden border border-light-outline-variant shadow-sm hover:shadow-md transition-shadow duration-state-change ease-state-change flex flex-col justify-between">
              <div>
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  className="w-full h-48 object-cover"
                />
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-gutter-md py-gutter-xs ${post.categoryClassName}`}>
                      <span className="font-body text-label-sm">
                        {post.category}
                      </span>
                    </span>
                    <span className="font-body text-label-sm text-light-on-surface-variant tabular-nums">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-deep-navy">
                    {post.title}
                  </h3>
                  <p className="font-body text-body-md text-deep-teal text-pretty">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-gutter-lg pb-gutter-lg pt-gutter-sm flex items-center gap-gutter-xs text-deep-navy">
                <span className="font-headline text-label-md">اقرأ المزيد</span>
                <IoArrowBack className="mt-0.5" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
