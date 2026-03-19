import { notFound } from "next/navigation";
import insights from "@/components/data/insights";
import InsightDetailClient from "@/components/industry-insights/InsightDetailClient";

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return insights.map((insight) => ({
    slug: insight.slug,
  }));
}

export default async function Page(props: Props) {
 
  const params = await props.params;
  const { slug } = params;
  
  const post = insights.find((p) => p.slug === slug);
  
  if (!post) {
    notFound();
  }

  const recent = insights.filter((p) => p.slug !== slug).slice(0, 3);

  return <InsightDetailClient post={post} recent={recent} />;
}