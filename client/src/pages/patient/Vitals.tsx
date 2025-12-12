import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Activity, RefreshCw, Heart } from 'lucide-react';
import { usePatients } from '@/hooks/usePatients';
import { formatDate } from '@/lib/mockData';

export default function PatientVitals() {
  const { vitals, fetchVitals, isLoading, error } = usePatients();

  const handleUpdateVitals = () => {
    console.log('Update vitals clicked');
    // todo: remove mock functionality - navigate to vitals input or open modal
  };

  useEffect(() => {
    fetchVitals();
  }, [fetchVitals]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pb-24 md:pb-8 animate-fade-in">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-3" data-testid="text-page-title">
              <Heart className="h-8 w-8" />
              Health Vitals
            </h1>
            <p className="text-white/90 text-lg">
              Track and monitor your health metrics
            </p>
          </div>
          <Button
            onClick={handleUpdateVitals}
            data-testid="button-update-vitals"
            variant="secondary"
            size="lg"
            className="shadow-lg hover:shadow-xl transition-all"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Update Vitals
          </Button>
        </div>
      </div>

      {/* Vital Cards Grid */}

      <Card className="border-2 hover:shadow-xl transition-all">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl">Recent Vitals</CardTitle>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-primary/5 rounded-lg border border-primary/20">
              <Activity className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Live data</span>
            </div>
          </div>
          <CardDescription>Latest readings from your records</CardDescription>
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
                <div key={v.id || idx} className="rounded-lg border bg-card p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold capitalize">
                      {v.type || v.vital_type || v.name || 'Recorded'}
                    </p>
                    {v.status && (
                      <span className="text-xs text-muted-foreground uppercase tracking-wide">
                        {v.status}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-bold">
                      {v.value ?? v.reading ?? v.measure ?? v.result ?? '—'}
                    </span>
                    {v.unit && <span className="text-sm text-muted-foreground">{v.unit}</span>}
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground flex justify-between">
                    <span>{v.normalRange || v.normal_range || ''}</span>
                    <span>
                      {formatDate(
                        v.recorded_at || v.recordedAt || v.log_date || v.date || v.created_at || ''
                      )}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
