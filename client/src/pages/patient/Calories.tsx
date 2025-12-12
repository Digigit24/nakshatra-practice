import { useEffect } from 'react';
import { Flame, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useNutrition } from '@/hooks/useNutrition';
import { formatDate } from '@/lib/mockData';

export default function PatientCalories() {
  const { mealLogs, fetchMealLogs, isLoading, error } = useNutrition();

  useEffect(() => {
    fetchMealLogs();
  }, [fetchMealLogs]);

  const totalCalories = mealLogs.reduce((sum: number, m: any) => sum + (Number(m.calories) || 0), 0);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Today&apos;s Total</CardTitle>
          <Badge variant="secondary">{totalCalories} kcal</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading calorie entries...</p>}
          {error && <p className="text-sm text-destructive">Failed to load calorie entries.</p>}
          {!isLoading && mealLogs.length === 0 && (
            <p className="text-sm text-muted-foreground">No calorie entries yet.</p>
          )}
          {mealLogs.slice(0, 12).map((meal: any, idx: number) => {
            const name =
              meal.food_description ||
              meal.meal_name ||
              meal.meal ||
              meal.title ||
              meal.name ||
              meal?.meal?.name ||
              'Entry';
            return (
              <div key={meal.id || idx} className="rounded-lg border bg-card p-3 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold leading-tight">{name}</p>
                      <p className="text-xs text-muted-foreground">
                        {meal.date ? formatDate(meal.date) : 'Not dated'}
                        {meal.time && ` • ${meal.time}`}
                      </p>
                    </div>
                  </div>
                  {meal.calories && <Badge variant="outline">{meal.calories} kcal</Badge>}
                </div>
                <Separator className="my-2" />
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  {['protein', 'carbs', 'fat'].map((macro) => (
                    <div key={macro} className="flex justify-between">
                      <span className="capitalize">{macro}</span>
                      <span className="font-semibold text-foreground">
                        {meal[macro] ? `${meal[macro]} g` : '—'}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between">
                    <span>Quantity</span>
                    <span className="font-semibold text-foreground">
                      {meal.quantity ?? meal.amount ?? '—'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
