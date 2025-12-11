
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useDoctor } from '@/hooks/useDoctor';
import { Activity, HeartPulse, Dumbbell, ClipboardList, ListChecks, Apple, BookOpen } from 'lucide-react';

const StatCard = ({ title, value, icon }: { title: string; value: number | string; icon: React.ReactNode }) => (
  <Card className="border-2 bg-gradient-to-br from-primary/5 to-primary/10">
    <CardContent className="p-4 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
      <div className="p-3 rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
    </CardContent>
  </Card>
);

const SimpleList = ({ items, fields }: { items: any[]; fields: string[] }) => (
  <div className="space-y-2">
    {items.slice(0, 8).map((item, idx) => (
      <div key={item.id || idx} className="rounded-lg border bg-background p-3 text-sm">
        {fields.map((f) => (
          <div key={f} className="flex justify-between text-xs">
            <span className="text-muted-foreground">{f}</span>
            <span className="font-semibold">{String(item[f] ?? '—')}</span>
          </div>
        ))}
      </div>
    ))}
  </div>
);

export default function DoctorDashboard() {
  const {
    consultations,
    fitnessPlans,
    workoutLogs,
    habitTemplates,
    habits,
    habitLogs,
    vitalTypes,
    vitalLogs,
    meditationPlans,
    meditationSessions,
    metrics,
    meals,
    mealLogs,
    calorieEntries,
    resources,
    isLoading,
    error,
    fetchConsultations,
    fetchFitnessPlans,
    fetchWorkoutLogs,
    fetchHabitTemplates,
    fetchHabits,
    fetchHabitLogs,
    fetchVitalTypes,
    fetchVitalLogs,
    fetchMeditationPlans,
    fetchMeditationSessions,
    fetchMetrics,
    fetchMeals,
    fetchMealLogs,
    fetchCalorieEntries,
    fetchResources,
  } = useDoctor();

  useEffect(() => {
    fetchConsultations();
    fetchFitnessPlans();
    fetchWorkoutLogs();
    fetchHabitTemplates();
    fetchHabits();
    fetchHabitLogs();
    fetchVitalTypes();
    fetchVitalLogs();
    fetchMeditationPlans();
    fetchMeditationSessions();
    fetchMetrics();
    fetchMeals();
    fetchMealLogs();
    fetchCalorieEntries();
    fetchResources();
  }, [
    fetchConsultations,
    fetchFitnessPlans,
    fetchWorkoutLogs,
    fetchHabitTemplates,
    fetchHabits,
    fetchHabitLogs,
    fetchVitalTypes,
    fetchVitalLogs,
    fetchMeditationPlans,
    fetchMeditationSessions,
    fetchMetrics,
    fetchMeals,
    fetchMealLogs,
    fetchCalorieEntries,
    fetchResources,
  ]);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase text-muted-foreground">Doctor Panel</p>
          <h1 className="text-3xl font-bold">Care Overview</h1>
          <p className="text-sm text-muted-foreground">Cross-patient visibility for consultations, fitness, habits, health, metrics, and nutrition.</p>
        </div>
        <Badge variant="outline" className="text-sm">Live data</Badge>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Consultations" value={consultations.length || 0} icon={<ClipboardList className="h-5 w-5" />} />
        <StatCard title="Workout Logs" value={workoutLogs.length || 0} icon={<Dumbbell className="h-5 w-5" />} />
        <StatCard title="Habits Logged" value={habitLogs.length || 0} icon={<Activity className="h-5 w-5" />} />
        <StatCard title="Vital Logs" value={vitalLogs.length || 0} icon={<HeartPulse className="h-5 w-5" />} />
      </div>

      {error && <p className="text-sm text-destructive">Request failed: {error}</p>}
      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <Card className="border-2">
        <CardHeader>
          <CardTitle>Data Explorer</CardTitle>
          <p className="text-sm text-muted-foreground">Browse key models from the backend APIs.</p>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="consultations" className="space-y-4">
            <TabsList className="flex flex-wrap gap-2">
              <TabsTrigger value="consultations">Consultations</TabsTrigger>
              <TabsTrigger value="fitness">Fitness</TabsTrigger>
              <TabsTrigger value="habits">Habits</TabsTrigger>
              <TabsTrigger value="health">Health</TabsTrigger>
              <TabsTrigger value="meditation">Meditation</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
              <TabsTrigger value="resources">Resources</TabsTrigger>
            </TabsList>

            <TabsContent value="consultations">
              <Separator className="my-2" />
              <SimpleList items={consultations} fields={['id', 'reason', 'status', 'date']} />
            </TabsContent>

            <TabsContent value="fitness">
              <Separator className="my-2" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2"><Dumbbell className="h-4 w-4" /> Plans</p>
                  <SimpleList items={fitnessPlans} fields={['id', 'name', 'plan_type', 'intensity']} />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2"><Activity className="h-4 w-4" /> Workout Logs</p>
                  <SimpleList items={workoutLogs} fields={['id', 'plan_name', 'date', 'duration_minutes']} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="habits">
              <Separator className="my-2" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold mb-2">Templates</p>
                  <SimpleList items={habitTemplates} fields={['id', 'title', 'description']} />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Habits</p>
                  <SimpleList items={habits} fields={['id', 'template', 'start_date']} />
                </div>
              </div>
              <Separator className="my-3" />
              <p className="text-sm font-semibold mb-2">Habit Logs</p>
              <SimpleList items={habitLogs} fields={['id', 'habit', 'log_date', 'is_completed']} />
            </TabsContent>

            <TabsContent value="health">
              <Separator className="my-2" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold mb-2">Vital Types</p>
                  <SimpleList items={vitalTypes} fields={['id', 'name', 'unit']} />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Vital Logs</p>
                  <SimpleList items={vitalLogs} fields={['id', 'vital_type', 'value', 'timestamp']} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="meditation">
              <Separator className="my-2" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold mb-2">Plans</p>
                  <SimpleList items={meditationPlans} fields={['id', 'title', 'duration_mins']} />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Sessions</p>
                  <SimpleList items={meditationSessions} fields={['id', 'date', 'completed', 'time_spent']} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="metrics">
              <Separator className="my-2" />
              <SimpleList items={metrics} fields={['id', 'metric_type', 'value', 'unit', 'date']} />
            </TabsContent>

            <TabsContent value="nutrition">
              <Separator className="my-2" />
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-semibold mb-2 flex items-center gap-2"><Apple className="h-4 w-4" /> Meals</p>
                  <SimpleList items={meals} fields={['id', 'name', 'calories', 'condition']} />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2">Meal Logs</p>
                  <SimpleList items={mealLogs} fields={['id', 'meal_name', 'date', 'calories']} />
                </div>
              </div>
              <Separator className="my-3" />
              <p className="text-sm font-semibold mb-2">Calorie Entries</p>
              <SimpleList items={calorieEntries} fields={['id', 'food_description', 'calories', 'date']} />
            </TabsContent>

            <TabsContent value="resources">
              <Separator className="my-2" />
              <SimpleList items={resources} fields={['id', 'title', 'category', 'condition']} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
