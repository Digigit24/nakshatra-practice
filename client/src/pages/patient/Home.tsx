import { useEffect, useMemo } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, HeartPulse, Dumbbell, Moon, Salad, Droplets } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { usePatients } from '@/hooks/usePatients';
import { mockPatient } from '@/lib/mockData';

type Tip = {
  title: string;
  detail: string;
  action: string;
  icon: LucideIcon;
};

const tips: Tip[] = [
  {
    title: 'Stay hydrated',
    detail: 'Sip water through the day to support digestion and energy.',
    action: 'Keep a bottle at your desk and aim for steady sips, not big gulps.',
    icon: Droplets,
  },
  {
    title: 'Balanced meals',
    detail: 'Pair protein, fiber, and healthy fats to keep blood sugar steady.',
    action: 'Build plates with colorful veggies plus a lean protein source.',
    icon: Salad,
  },
  {
    title: 'Move every hour',
    detail: 'Short movement breaks boost circulation and mood.',
    action: 'Stand, stretch, or take a 5-minute walk between tasks.',
    icon: Dumbbell,
  },
  {
    title: 'Protect your sleep',
    detail: 'Consistent bedtimes improve recovery and focus.',
    action: 'Wind down with a screen-free 20 minutes before bed.',
    icon: Moon,
  },
  {
    title: 'Check in with yourself',
    detail: 'Notice stress signals early and respond with calm.',
    action: 'Try a 3-breath reset or a quick journaling note when tense.',
    icon: Sparkles,
  },
  {
    title: 'Heart-first habits',
    detail: 'Gentle cardio and mindful breathing support heart health.',
    action: 'Add a light walk after meals and 2 minutes of deep breaths.',
    icon: HeartPulse,
  },
];

export default function PatientHome() {
  const { user } = useAuth();
  const { profile, fetchProfile } = usePatients();

  useEffect(() => {
    if (!profile) {
      fetchProfile();
    }
  }, [profile, fetchProfile]);

  const displayName = useMemo(() => {
    const name =
      (profile as any)?.full_name ||
      (profile as any)?.fullName ||
      user?.full_name ||
      (user as any)?.fullName ||
      user?.username ||
      mockPatient.fullName ||
      'there';
    return name.trim();
  }, [profile, user]);

  const firstName = displayName.split(' ')[0] || displayName;

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
        <CardHeader className="space-y-2">
          <Badge variant="secondary" className="w-fit bg-white/15 text-white hover:bg-white/20">
            Nakshatra Health Program
          </Badge>
          <CardTitle className="text-3xl font-bold">
            Hi {firstName}! 👋
          </CardTitle>
          <p className="text-sm text-white/90">
            Here are a few quick tips tailored to keep you moving, nourished, and rested today.
          </p>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tips.map((tip) => (
          <Card key={tip.title} className="border-muted-foreground/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-lg font-semibold">{tip.title}</CardTitle>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                <tip.icon className="h-5 w-5" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">{tip.detail}</p>
              <div className="rounded-lg bg-muted px-3 py-2 text-sm text-foreground">
                <span className="font-semibold text-primary">Try this:</span>{' '}
                {tip.action}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
