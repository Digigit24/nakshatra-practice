import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, CheckCircle2, Flame } from 'lucide-react';
import { useHabits } from '@/hooks/useHabits';
import { usePatients } from '@/hooks/usePatients';
import { formatDate } from '@/lib/mockData';

export default function HabitsPage() {
  const { habits, habitLogs, fetchHabits, fetchHabitLogs, isLoading, error } = useHabits();
  const { profile } = usePatients();

  useEffect(() => {
    fetchHabits();
    fetchHabitLogs();
  }, [fetchHabits, fetchHabitLogs]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pb-24 md:pb-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Activity className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Habits</h1>
            <p className="text-white/90 text-lg mt-1">
              Live habit data for {profile?.full_name || profile?.fullName || 'you'}
            </p>
          </div>
        </div>
      </div>

      <Card className="border-2 hover:shadow-xl transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>My Habits</CardTitle>
            <CardDescription>Latest from backend</CardDescription>
          </div>
          <Badge variant="outline">{habits.length} active</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading habits...</p>}
          {error && <p className="text-sm text-destructive">Failed to load habits.</p>}
          {!isLoading && !error && habits.length === 0 && (
            <p className="text-sm text-muted-foreground">No habits found.</p>
          )}
          {!isLoading && habits.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {habits.slice(0, 12).map((habit: any) => {
                const name =
                  habit.template_title ||
                  habit.template_name ||
                  habit.name ||
                  habit.title ||
                  habit.habit_name ||
                  habit.template?.title ||
                  'Habit';
                const desc =
                  habit.template?.description ||
                  habit.description ||
                  habit.details ||
                  '';
                const start = habit.start_date || habit.startDate || habit.started_at || habit.created_at;
                return (
                  <Card key={habit.id || habit.habit_id || name} className="border bg-card shadow-sm">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold">{name}</p>
                        {habit.completed && <CheckCircle2 className="h-4 w-4 text-green-500" />}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {desc || 'Keeping track daily'}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>
                          Target: {habit.target ?? habit.goal ?? habit.target_value ?? '—'} {habit.unit ?? ''}
                        </span>
                        {start && <span>{formatDate(start)}</span>}
                      </div>
                      {habit.streak_days !== undefined && habit.streak_days > 0 && (
                        <div className="flex items-center gap-1 text-orange-600 text-xs font-semibold">
                          <Flame className="h-4 w-4" /> {habit.streak_days} day streak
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

      {habitLogs.length > 0 && (
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Recent Habit Logs</CardTitle>
            <CardDescription>Latest check-ins</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {habitLogs.slice(0, 8).map((log: any, idx: number) => (
              <div
                key={log.id || idx}
                className="flex items-center justify-between rounded-lg border bg-card p-3 text-sm"
              >
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{log.habit || log.name || 'Habit'}</Badge>
                  <span className="text-muted-foreground">
                    {formatDate(log.date || log.created_at || '')}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {log.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
