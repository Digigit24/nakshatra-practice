import { useEffect } from 'react';
import { Apple, Utensils } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useNutrition } from '@/hooks/useNutrition';
import { formatDate } from '@/lib/mockData';

export default function PatientMeals() {
  const { mealLogs, fetchMealLogs, isLoading, error } = useNutrition();

  useEffect(() => {
    fetchMealLogs();
  }, [fetchMealLogs]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Meals</CardTitle>
          <Badge variant="outline">{mealLogs.length || 0} entries</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading meals...</p>}
          {error && <p className="text-sm text-destructive">Failed to load meal logs.</p>}
          {!isLoading && mealLogs.length === 0 && (
            <p className="text-sm text-muted-foreground">No meal logs yet.</p>
          )}
          {mealLogs.slice(0, 12).map((meal: any, idx: number) => {
            const name =
              meal.meal_name ||
              meal.meal ||
              meal.title ||
              meal.name ||
              meal.food_description ||
              meal?.meal?.name ||
              meal?.meal?.meal_name ||
              'Meal';
            return (
              <div key={meal.id || idx} className="rounded-lg border bg-card p-3 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Utensils className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-semibold leading-tight">{name}</p>
                      <p className="text-xs text-muted-foreground">
                        {meal.date ? formatDate(meal.date) : 'Not dated'}
                        {meal.time && ` • ${meal.time}`}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {meal.calories && <Badge variant="secondary">{meal.calories} kcal</Badge>}
                    {meal.custom_calories && (
                      <Badge variant="outline">Custom: {meal.custom_calories} kcal</Badge>
                    )}
                  </div>
                </div>
                {(meal.items || meal.description) && (
                  <>
                    <Separator className="my-2" />
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {meal.description ||
                        (Array.isArray(meal.items)
                          ? meal.items.map((i: any) => i.name || i).join(', ')
                          : String(meal.items))}
                    </p>
                  </>
                )}
                <Separator className="my-2" />
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Quantity</span>
                    <span className="font-semibold text-foreground">
                      {meal.quantity ?? meal.amount ?? '—'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Meal ID</span>
                    <span className="font-semibold text-foreground">
                      {meal.id ?? meal.meal_log_id ?? '—'}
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
