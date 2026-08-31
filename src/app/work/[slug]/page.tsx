import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar, Footer } from "@/components/layout";
import { CaseStudyView } from "@/components/sections/CaseStudyView";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import {
  assetPath,
  getStudyBySlug,
  selectedWork,
} from "@/data/caseStudies";
import { SITE_URL } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return selectedWork.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) return {};

  const title = `${study.title} — Case Study`;
  const description = study.description;
  const url = `${SITE_URL}/work/${study.slug}`;
  const image = assetPath(study.scan);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${study.title} — Raji Dewebs`,
      description,
      url,
      type: "article",
      images: [{ url: image, alt: study.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} — Raji Dewebs`,
      description,
      images: [image],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: study.title,
    description: study.description,
    url: `${SITE_URL}/work/${study.slug}`,
    image: `${SITE_URL}${assetPath(study.scan)}`,
    creator: {
      "@type": "Organization",
      name: "Raji Dewebs",
    },
  };

  return (
    <>
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main id="main">
        <CaseStudyView study={study} />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
