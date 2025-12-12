import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, Dumbbell, Heart } from 'lucide-react';
import { usePatients } from '@/hooks/usePatients';
import { formatDate } from '@/lib/mockData';

export default function FitnessPage() {
  const { vitals, fetchVitals, isLoading, error } = usePatients();

  useEffect(() => {
    fetchVitals();
  }, [fetchVitals]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pb-24 md:pb-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-secondary to-secondary/80 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Dumbbell className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">Vital Records</h1>
            <p className="text-white/90 text-lg mt-1">Live data from backend</p>
          </div>
        </div>
      </div>

      <Card className="border-2 hover:shadow-xl transition-all">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <div>
            <CardTitle>Recent Vitals</CardTitle>
            <CardDescription>Latest entries fetched from your account</CardDescription>
          </div>
          <Badge variant="outline" className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" />
            {vitals.length} records
          </Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading vitals...</p>}
          {error && <p className="text-sm text-destructive">Failed to load vitals.</p>}
          {!isLoading && !error && vitals.length === 0 && (
            <p className="text-sm text-muted-foreground">No vitals found.</p>
          )}
          {!isLoading && vitals.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vitals.slice(0, 12).map((v: any, idx: number) => (
                <Card key={v.id || idx} className="border bg-card shadow-sm">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold capitalize">
                        {v.type || v.vital_type || v.name || 'Recorded'}
                      </p>
                      {v.status && (
                        <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                          {v.status}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold">
                        {v.value ?? v.reading ?? v.measure ?? v.result ?? '—'}
                      </span>
                      {v.unit && <span className="text-sm text-muted-foreground">{v.unit}</span>}
                    </div>
                    <div className="text-xs text-muted-foreground flex justify-between">
                      <span>{v.normalRange || v.normal_range || ''}</span>
                      <span>
                        {formatDate(
                          v.recorded_at || v.recordedAt || v.log_date || v.date || v.created_at || ''
                        )}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
