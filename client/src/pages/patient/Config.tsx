import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { usePatients } from '@/hooks/usePatients';

export default function PatientConfig() {
  const { config, profile, fetchConfig, isLoading, error } = usePatients();

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  // API sometimes returns { success: true, data: {...} }
  const cfg = (config as any)?.data ?? config ?? {};
  const entries = cfg ? Object.entries(cfg) : [];

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Patient Configuration</CardTitle>
            <p className="text-sm text-muted-foreground">
              Program settings and targets
            </p>
          </div>
          {profile?.condition && (
            <Badge variant="secondary">{profile.condition}</Badge>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading configuration...</p>}
          {error && <p className="text-sm text-destructive">Failed to load configuration.</p>}
          {!isLoading && !error && entries.length === 0 && (
            <p className="text-sm text-muted-foreground">No configuration found.</p>
          )}
          {!isLoading && entries.length > 0 && (
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InfoCard label="Height" value={cfg.height ? `${cfg.height}` : '—'} />
                <InfoCard label="Weight" value={cfg.weight ? `${cfg.weight}` : '—'} />
                <InfoCard label="Age" value={cfg.age ? `${cfg.age}` : '—'} />
                <InfoCard label="Target Calories" value={cfg.target_calories ?? '—'} />
                <InfoCard label="User ID" value={cfg.user ?? '—'} />
              </div>

              {cfg.modules && Array.isArray(cfg.modules) && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Enabled Modules</p>
                    <div className="flex flex-wrap gap-2">
                      {cfg.modules.map((mod: string) => (
                        <Badge key={mod} variant="outline">
                          {mod}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: any }) {
  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <p className="text-xs uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="text-xl font-bold text-foreground mt-1">
        {value === null || value === undefined || value === '' ? '—' : value}
      </p>
    </div>
  );
}
