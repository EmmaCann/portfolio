import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/portfolio";
import { pageMetadata, visibleProjects } from "@/lib/site";

const locale = "en";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return visibleProjects.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  return visibleProjects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata(locale, await getProject(params));
}
export default async function ProjectPage({ params }: Props) {
  return <CaseStudy locale={locale} project={await getProject(params)} />;
}
