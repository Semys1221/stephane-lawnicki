import Image from "next/image";
import { Bookmark, Clock } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BLOG_POSTS } from "@/lib/site";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA]">
      <PageHero
        title="Perspectives & Insights"
        subtitle="S'approprier la gestion de ses sujets privés est la quintessence de ceux qui avancent."
      />
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="mx-auto mb-24 max-w-3xl space-y-8 text-center text-lead leading-relaxed text-neutral-800">
          <p className="font-light text-marketing-muted">
            Nous partageons nos analyses, dossiers techniques et décryptages pour vous permettre d&apos;appréhender, avec
            acuité et sérénité, les évolutions fiscales et l&apos;architecture de nos marchés de capitaux.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col justify-between border border-gray-100 bg-white p-6 shadow-sm transition-all duration-500 hover:border-gray-200 hover:shadow-xl"
            >
              <div>
                <div className="relative mb-6 aspect-[4/3] w-full overflow-hidden bg-neutral-100">
                  <Image
                    src={post.img}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="mb-3 flex items-center gap-3 text-small font-semibold uppercase tracking-wider text-blue-600">
                  <Bookmark size={12} />
                  {post.category}
                </div>
                <h3 className="heading-4 mb-4 tracking-tight text-black transition-colors duration-300 group-hover:text-blue-600">
                  {post.title}
                </h3>
                <p className="mb-6 text-small leading-relaxed text-neutral-500">{post.excerpt}</p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-6 text-small text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} />
                  <span>{post.readTime} de lecture</span>
                </div>
                <span>{post.date}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
