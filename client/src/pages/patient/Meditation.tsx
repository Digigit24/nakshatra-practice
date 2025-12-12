import { useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Sparkles } from 'lucide-react';
import { useMeditation } from '@/hooks/useMeditation';
import { formatDate } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { usePatients } from '@/hooks/usePatients';

export default function MeditationPage() {
  const { sessions, fetchSessions, isLoading, error } = useMeditation();
  const { user } = useAuth();
  const { profile: patientProfile } = usePatients();

  const currentPatientId = useMemo(() => {
    return (
      (patientProfile as any)?.id ||
      (patientProfile as any)?.patient ||
      (patientProfile as any)?.user ||
      (user as any)?.patient_id ||
      (user as any)?.patient?.id ||
      (user as any)?.id
    );
  }, [patientProfile, user]);
  const userEmail = useMemo(
    () => (user as any)?.email || (patientProfile as any)?.email,
    [user, patientProfile]
  );

  useEffect(() => {
    fetchSessions(currentPatientId);
  }, [fetchSessions, currentPatientId]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pb-24 md:pb-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-secondary to-secondary/80 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Brain className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Meditation Sessions</h1>
            <p className="text-white/90 text-lg mt-1">Live sessions from backend</p>
          </div>
        </div>
      </div>

      <Card className="border-2 hover:shadow-xl transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Recent Sessions</CardTitle>
            <CardDescription>Latest meditation sessions logged</CardDescription>
          </div>
          <Badge variant="outline">{sessions.length} total</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading sessions...</p>}
          {error && <p className="text-sm text-destructive">Failed to load sessions.</p>}
          {!isLoading && !error && sessions.length === 0 && (
            <p className="text-sm text-muted-foreground">No sessions found.</p>
          )}
          {!isLoading && sessions.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sessions
                .filter((s: any) => {
                  if (!currentPatientId && !userEmail) return true;
                  const idMatch =
                    currentPatientId !== undefined &&
                    currentPatientId !== null &&
                    String(s.user ?? s.patient ?? s.user_id ?? s.patient_id ?? '') ===
                      String(currentPatientId);
                  const emailMatch =
                    userEmail &&
                    (s.user_email === userEmail ||
                      s.patient_email === userEmail ||
                      s.email === userEmail);
                  return idMatch || emailMatch || s.user === undefined;
                })
                .slice(0, 12)
                .map((s: any, idx: number) => {
                const title =
                  s.plan_name ||
                  s.plan ||
                  s.title ||
                  s.session_name ||
                  s.name ||
                  'Session';
                const description =
                  s.description ||
                  s.notes ||
                  s.details ||
                  'Mindfulness session';
                const date = s.date || s.recorded_at || s.created_at || s.log_date;
                const time = s.time || s.log_time;
                const duration = s.duration_minutes ?? s.duration ?? s.time_spent;
                const moodBefore = s.mood_before || s.moodBefore;
                const moodAfter = s.mood_after || s.moodAfter;
                const planName = s.plan_name || s.plan;
                return (
                  <Card key={s.id || idx} className="border bg-card shadow-sm">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold">{title}</p>
                          {planName && (
                            <p className="text-[11px] text-muted-foreground">{planName}</p>
                          )}
                        </div>
                        {duration != null && (
                          <span className="text-xs text-muted-foreground">{duration} mins</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          {date ? formatDate(date) : 'Not dated'}
                          {time && ` • ${time}`}
                        </span>
                        <span className="flex items-center gap-1 text-primary">
                          <Sparkles className="h-3 w-3" /> {moodAfter || moodBefore || s.mood || s.type || ''}
                        </span>
                      </div>
                      {(moodBefore || moodAfter) && (
                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span>Before: {moodBefore || '—'}</span>
                          <span>After: {moodAfter || '—'}</span>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
