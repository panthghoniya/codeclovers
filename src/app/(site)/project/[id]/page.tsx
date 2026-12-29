import type { Metadata } from "next";
import { projects } from "@/assets/projects";
import ProjectDetail from "@/views/ProjectDetail";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => String(p.id) === id);
  return { title: `${project?.title} | Code Clover`, description: project?.description };
}

export default async function Page({ params }: Props) {
  return <ProjectDetail id={(await params).id} />;
}
