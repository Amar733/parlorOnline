'use client';

import { useEffect, useState } from 'react';
import { getTeamMembers, getTeamHeader } from '@/lib/api';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { buildImageUrl } from '@/utils/buildImageUrl';
import type { TeamMember, TeamHeader } from '@/lib/types';

export default function TeamPageClient() {
  const [teamData, setTeamData] = useState<TeamMember[]>([]);
  const [headerData, setHeaderData] = useState<TeamHeader | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const [team, header] = await Promise.all([
        getTeamMembers(),
        getTeamHeader()
      ]);
      setTeamData(team.data);
      setHeaderData(header.data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{headerData?.title}</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          {headerData?.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamData.map((member) => (
          <Card key={member.id} className="text-center">
            <CardContent className="p-6">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <Image
                  src={buildImageUrl(member.image) || '/favicon.ico'}
                  alt={member.name}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
              <p className="text-muted-foreground">{member.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
