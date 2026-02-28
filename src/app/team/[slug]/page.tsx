import { getTopbarData } from "@/lib/api";
import { API_BASE_URL } from "@/lib/config";
import { notFound } from "next/navigation";
import TeamMemberClient from "./team-member-client";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

export async function generateStaticParams() {
  return [];
}

interface TeamMemberPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: TeamMemberPageProps) {
  const response = await fetch(
    `${API_BASE_URL}/about/teamMembers`,
    {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    }
  );
  const teamData = await response.json();

  const member = teamData.data.find((m: any) => m.slug === params.slug);

  if (!member) {
    return {
      title: "Team Member Not Found",
    };
  }

  return {
    title: member.title,
    description: member.short_description,
    keywords: member.keywords.join(", "),
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const response = await fetch(
    `${API_BASE_URL}/about/teamMembers?t=${Date.now()}`,
    {
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    }
  );
  const teamData = await response.json();

  const topbarData = await getTopbarData();
  const member = teamData.data.find((m: any) => m.slug === params.slug);

  if (!member) {
    notFound();
  }

  return (
    <TeamMemberClient member={member} phoneNumber={topbarData.data.phone} />
  );
}
