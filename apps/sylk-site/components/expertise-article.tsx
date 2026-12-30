import { PageHero } from "@/components/page-hero";

export function ExpertiseArticle({
  title,
  subtitle,
  paragraphs,
  heading,
  closing,
}: {
  title: string;
  subtitle: string;
  paragraphs: string[];
  heading: string;
  closing: string[];
}) {
  return (
    <div className="bg-white">
      <PageHero title={title} subtitle={subtitle} />
      <section className="px-6 py-24">
        <div className="mx-auto max-w-3xl space-y-8 text-lead leading-relaxed text-neutral-800">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h3 className="heading-4 mt-12 mb-6 tracking-tight text-black">{heading}</h3>
          {closing.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="pt-8">
            <span className="font-medium text-black">Les décisions qui façonnent l&apos;avenir se prennent aujourd&apos;hui.</span>
          </p>
        </div>
      </section>
    </div>
  );
}
