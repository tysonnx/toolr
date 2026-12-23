import { notFound } from "next/navigation";
import { TOOLS } from "@/config/tools";
import ToolRenderer from "@/components/ToolRenderer";

export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.slug }));
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();
  return <ToolRenderer tool={tool} />;
}