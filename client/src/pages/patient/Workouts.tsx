import { useEffect } from 'react';
import { Dumbbell, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useFitness } from '@/hooks/useFitness';
import { formatDate } from '@/lib/mockData';

export default function PatientWorkouts() {
  const { workoutLogs, fetchWorkoutLogs, isLoading, error } = useFitness();

  useEffect(() => {
    fetchWorkoutLogs();
  }, [fetchWorkoutLogs]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Workouts</CardTitle>
          <Badge variant="outline">{workoutLogs.length || 0} logged</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading workouts...</p>}
          {error && <p className="text-sm text-destructive">Failed to load workouts.</p>}
          {!isLoading && workoutLogs.length === 0 && (
            <p className="text-sm text-muted-foreground">No workouts found yet.</p>
          )}
          {workoutLogs.slice(0, 10).map((workout: any, idx: number) => {
            const title =
              workout.plan_name ||
              workout.plan ||
              workout.title ||
              workout.name ||
              workout.workout ||
              'Workout';
            const date = workout.date || workout.log_date || workout.performed_at || workout.created_at;
            const time = workout.time || workout.log_time || workout.performed_time;
            const duration = workout.duration_minutes ?? workout.duration ?? workout.time_spent;
            const calories = workout.calories_burned ?? workout.calories;
            const notes = workout.notes || workout.description || workout.details;
            return (
              <div key={workout.id || idx} className="rounded-lg border bg-card p-3 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold leading-tight">{title}</p>
                      <p className="text-xs text-muted-foreground">
                        {date ? formatDate(date) : 'Not dated'}
                        {time && ` • ${time}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {duration != null && <Badge variant="secondary">{duration} mins</Badge>}
                    {calories != null && <Badge variant="outline">{calories} kcal</Badge>}
                  </div>
                </div>
                {(notes || workout.exercises) && (
                  <>
                    <Separator className="my-2" />
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {notes ||
                        (Array.isArray(workout.exercises)
                          ? `${workout.exercises.length} exercises`
                          : String(workout.exercises))}
                    </p>
                  </>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
