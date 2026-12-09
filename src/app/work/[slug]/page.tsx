import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { WorkDetailClient } from "@/components/WorkDetailClient";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Header backHref="/#work" backLabel="All work" />
      <WorkDetailClient project={project} />
    </>
  );
}
