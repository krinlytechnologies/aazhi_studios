import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryModal from "@/components/EnquiryModal";
import { STORY_BRIEFS, getStoryBrief } from "@/data/storyBriefs";

export function generateStaticParams() {
  return STORY_BRIEFS.map((story) => ({ slug: story.slug }));
}

function imageSrc(path: string): string {
  return path
    .split("/")
    .map((segment) => (segment ? encodeURIComponent(decodeURIComponent(segment)) : segment))
    .join("/");
}

export default async function StoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBrief(slug);
  if (!story) notFound();

  return (
    <article className="texture-paper">
      <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc(story.heroImage)}
          alt={`${story.label} interior concept render`}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
        <div className="container-editorial absolute inset-x-0 bottom-10 sm:bottom-14">
          <p className="eyebrow text-ivory/80">The Space Journal</p>
          <h1 className="heading-display mt-3 text-4xl text-ivory sm:text-5xl md:text-6xl">
            {story.label}
          </h1>
        </div>
      </div>

      <div className="section">
        <div className="container-editorial grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <Link
              href="/#projects"
              className="eyebrow inline-flex items-center gap-2 text-brown/70 transition-colors hover:text-terracotta"
            >
              <span aria-hidden>&larr;</span> Back to The Space Journal
            </Link>
          </div>

          <div className="max-w-2xl md:col-span-8">
            <p className="eyebrow text-terracotta">Client Brief</p>
            <div className="mt-4 flex flex-col gap-5">
              {story.clientBrief.map((paragraph, i) => (
                <p key={i} className="text-lg leading-relaxed text-charcoal/80">
                  {paragraph}
                </p>
              ))}
            </div>

            <p className="eyebrow mt-14 text-terracotta">Our Design Approach</p>
            <div className="mt-4 flex flex-col gap-5">
              {story.designApproach.map((paragraph, i) => (
                <p key={i} className="text-lg leading-relaxed text-charcoal/80">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-14">
              <EnquiryModal triggerClassName="eyebrow rounded-full bg-terracotta px-7 py-3 text-ivory transition-colors hover:bg-brown" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
