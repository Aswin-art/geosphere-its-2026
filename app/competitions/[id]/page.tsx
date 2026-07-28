import { notFound } from "next/navigation";
import { COMPETITIONS_DATA, CompetitionDetailPage } from "@/features/competitions";

export async function generateStaticParams() {
  return COMPETITIONS_DATA.map((comp) => ({
    id: comp.id,
  }));
}

interface CompetitionPageProps {
  params: Promise<{ id: string }>;
}

export default async function CompetitionPage({ params }: CompetitionPageProps) {
  const { id } = await params;
  const competition = COMPETITIONS_DATA.find((c) => c.id === id);

  if (!competition) {
    notFound();
  }

  return <CompetitionDetailPage competition={competition} />;
}
