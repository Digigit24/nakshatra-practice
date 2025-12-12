import { useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { User, Mail, Phone, LogOut, Sparkles } from 'lucide-react';
import { usePatients } from '@/hooks/usePatients';
import { useAuth } from '@/contexts/AuthContext';
import { mockPatient } from '@/lib/mockData';

export default function PatientProfile() {
  const { user } = useAuth();
  const { profile, fetchProfile } = usePatients();

  useEffect(() => {
    if (!profile) {
      fetchProfile();
    }
  }, [profile, fetchProfile]);

  const displayName = useMemo(() => {
    return (
      (profile as any)?.full_name ||
      (profile as any)?.fullName ||
      user?.full_name ||
      (user as any)?.fullName ||
      user?.username ||
      mockPatient.fullName
    );
  }, [profile, user]);

  const displayEmail =
    (profile as any)?.email || user?.email || mockPatient.email || 'Not provided';
  const displayPhone =
    (profile as any)?.phone || (user as any)?.phone || mockPatient.phone || 'Not provided';

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    // todo: wire to real logout flow
    console.log('Logging out…');
  };

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 animate-fade-in">
      <Card className="overflow-hidden border-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-xl">
        <CardContent className="relative p-6 md:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10" />
          <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white text-xl font-semibold">
                {initials || 'U'}
              </div>
              <div className="space-y-1">
                <p className="text-sm uppercase tracking-wide text-white/80">Profile</p>
                <CardTitle className="text-3xl font-bold">
                  Hi {displayName}! <span role="img" aria-label="wave">👋</span>
                </CardTitle>
                <p className="text-sm text-white/85">
                  Keep your account details up to date.
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="self-start bg-white/20 text-white border-white/30">
              Account
            </Badge>
          </div>
        </CardContent>
      </Card>

      <Card className="border-2 shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <User className="h-6 w-6" />
            </div>
            <div>
              <CardTitle>User Information</CardTitle>
              <p className="text-sm text-muted-foreground">Your basic contact details</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <InfoRow label="Full Name" value={displayName} icon={<User className="h-4 w-4" />} />
            <InfoRow label="Email" value={displayEmail} icon={<Mail className="h-4 w-4" />} />
            <InfoRow label="Phone" value={displayPhone} icon={<Phone className="h-4 w-4" />} />
          </div>

          <Separator />

          <div className="flex flex-wrap gap-3">
            <Button variant="destructive" onClick={handleLogout} className="flex items-center gap-2">
              <LogOut className="h-4 w-4" />
              Logout
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-dashed border-primary/30 bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Sparkles className="h-5 w-5" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-semibold text-foreground">Tip</p>
            <p className="text-sm text-muted-foreground">
              For any changes to your profile, reach out to your care team or update your email and phone in the admin portal.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-card p-3 shadow-sm">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
        {icon}
        <span>{label}</span>
      </div>
      <p className="mt-2 text-lg font-semibold text-foreground">{value || 'Not provided'}</p>
    </div>
  );
}
