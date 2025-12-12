import { useEffect } from 'react';
import { Activity, LineChart } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useHealth } from '@/hooks/useHealth';
import { formatDate } from '@/lib/mockData';

export default function PatientHealth() {
  const { vitalLogs, fetchVitalLogs, isLoading, error } = useHealth();

  useEffect(() => {
    fetchVitalLogs();
  }, [fetchVitalLogs]);

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8">
      <Card className="border-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Metrics</CardTitle>
          <Badge variant="outline">{vitalLogs.length || 0} entries</Badge>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading && <p className="text-sm text-muted-foreground">Loading metrics...</p>}
          {error && <p className="text-sm text-destructive">Failed to load metrics.</p>}
          {!isLoading && vitalLogs.length === 0 && (
            <p className="text-sm text-muted-foreground">No metrics captured yet.</p>
          )}
          {vitalLogs.slice(0, 12).map((log: any, idx: number) => (
            <div key={log.id || idx} className="rounded-lg border bg-card p-3 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold leading-tight">{log.type || 'Vitals'}</p>
                    <p className="text-xs text-muted-foreground">
                      {log.recorded_at ? formatDate(log.recorded_at) : 'Not dated'}
                    </p>
                  </div>
                </div>
                {log.value && <Badge variant="secondary">{log.value}</Badge>}
              </div>
              <Separator className="my-2" />
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                {Object.entries(log)
                  .filter(([k]) => !['id', 'type', 'recorded_at', 'value'].includes(k))
                  .slice(0, 4)
                  .map(([key, value]) => (
                    <div key={key} className="flex justify-between gap-2">
                      <span className="capitalize">{key.replace(/_/g, ' ')}</span>
                      <span className="font-semibold text-foreground">
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
