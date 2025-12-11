import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, LogOut, Save, Sparkles, ArrowLeft, Activity, HeartPulse, Dumbbell, BookOpenCheck } from 'lucide-react';
import { mockPatient, mockProgramConfig, mockConsultations, mockTodayHabits, formatDate } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { usePatients } from '@/hooks/usePatients';
import { useConsultations } from '@/hooks/useConsultations';
import { useFitness } from '@/hooks/useFitness';
import { useHealth } from '@/hooks/useHealth';
import { useHabits } from '@/hooks/useHabits';
import { useMeditation } from '@/hooks/useMeditation';
import { useNutrition } from '@/hooks/useNutrition';

export default function PatientProfile() {
  const { toast } = useToast();
  const { user } = useAuth();
  const {
    profile: patientProfile,
    config: patientConfig,
    vitals: patientVitals,
    fetchProfile,
    fetchConfig,
    fetchVitals,
    isLoading: patientLoading,
    error: patientError,
  } = usePatients();
  const {
    consultations,
    fetchConsultations,
    isLoading: consultationsLoading,
    error: consultationsError,
  } = useConsultations();
  const {
    workoutLogs,
    fetchWorkoutLogs,
    isLoading: fitnessLoading,
    error: fitnessError,
  } = useFitness();
  const {
    vitalLogs,
    fetchVitalLogs,
    isLoading: healthLoading,
    error: healthError,
  } = useHealth();
  const {
    habits,
    habitLogs,
    fetchHabits,
    fetchHabitLogs,
    isLoading: habitsLoading,
    error: habitsError,
  } = useHabits();
  const {
    sessions,
    fetchSessions,
    isLoading: meditationLoading,
    error: meditationError,
  } = useMeditation();
  const {
    mealLogs,
    fetchMealLogs,
    isLoading: nutritionLoading,
    error: nutritionError,
  } = useNutrition();
  // todo: remove mock functionality - replace with API calls
  const [profile, setProfile] = useState({
    fullName: mockPatient.fullName,
    email: mockPatient.email,
    phone: mockPatient.phone,
    dateOfBirth: mockPatient.dateOfBirth
  });
  const [activeTab, setActiveTab] = useState('info');
  const [panelOpen, setPanelOpen] = useState(false);

  const renderBackButton = () => (
    <Button
      variant="ghost"
      size="sm"
      className="mb-3 flex w-fit items-center gap-2"
      onClick={() => setActiveTab('info')}
    >
      <ArrowLeft className="h-4 w-4" />
      Back to all tabs
    </Button>
  );

  const identity = useMemo(
    () => ({
      name: user?.fullName || patientProfile?.full_name || patientProfile?.fullName || profile.fullName,
      email: user?.email || patientProfile?.email || profile.email,
    }),
    [user, patientProfile, profile.fullName, profile.email]
  );

  const tabItems = [
    { value: 'info', label: 'Info', accent: 'Jump to a panel' },
    { value: 'config', label: 'Patient Config', accent: 'Program + modules overview' },
    { value: 'vitals', label: 'Vital Records', accent: 'Weights, sugar, hormones' },
    { value: 'habits', label: 'Habits', accent: 'Daily streaks & check-ins' },
    { value: 'consultations', label: 'Consultations', accent: 'Sessions & status' },
    { value: 'workouts', label: 'Workout Logs', accent: 'Plans & exercises' },
    { value: 'meditation', label: 'Meditation Sessions', accent: 'Breath & calm' },
    { value: 'health', label: 'Health Metrics', accent: 'Trends & insights' },
    { value: 'meals', label: 'Meal Logs', accent: 'Nutrition snapshots' },
    { value: 'calories', label: 'Calorie Entries', accent: 'Daily intake' },
  ];

  const asList = (data: any): any[] => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.results)) return data.results;
    return [];
  };

  const renderKeyValues = (obj: Record<string, any>) => {
    const entries = Object.entries(obj || {}).slice(0, 6);
    if (!entries.length) return <p className="text-xs text-muted-foreground">No details</p>;
    return (
      <div className="grid gap-1 text-xs">
        {entries.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-2 border-b border-muted/40 py-1 last:border-b-0">
            <span className="text-muted-foreground">{k}</span>
            <span className="font-semibold text-right break-all">
              {typeof v === 'object' ? JSON.stringify(v) : String(v)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  // Form handlers removed to keep this view read-only

  const handleSaveProfile = () => {
    console.log('Saving profile:', profile);
    // todo: remove mock functionality - PUT to API
    toast({
      title: "Profile updated!",
      description: "Your profile changes have been saved successfully.",
    });
  };

  const handleLogout = () => {
    console.log('Logging out...');
    // todo: remove mock functionality - clear auth and redirect
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };

  // Sync fetched patient profile into the editable form so live data shows up immediately
  useEffect(() => {
    if (patientProfile) {
      setProfile((prev) => ({
        ...prev,
        fullName: patientProfile.full_name || patientProfile.fullName || prev.fullName,
        email: patientProfile.email || prev.email,
        phone: patientProfile.phone || prev.phone,
        dateOfBirth: patientProfile.date_of_birth || patientProfile.dateOfBirth || prev.dateOfBirth,
      }));
    }
  }, [patientProfile]);

  // Preload minimal data so the sidebar has something to show even before interaction
  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    switch (activeTab) {
      case 'config':
        fetchProfile();
        fetchConfig();
        break;
      case 'vitals':
        fetchVitals();
        break;
      case 'habits':
        fetchHabits();
        fetchHabitLogs();
        break;
      case 'consultations':
        fetchConsultations();
        break;
      case 'workouts':
        fetchWorkoutLogs();
        break;
      case 'meditation':
        fetchSessions();
        break;
      case 'health':
        fetchVitalLogs();
        break;
      case 'meals':
        fetchMealLogs();
        break;
      case 'calories':
        fetchMealLogs();
        break;
      default:
        break;
    }
  }, [
    activeTab,
    fetchConfig,
    fetchConsultations,
    fetchHabits,
    fetchHabitLogs,
    fetchMealLogs,
    fetchProfile,
    fetchVitals,
    fetchVitalLogs,
    fetchWorkoutLogs,
    fetchSessions,
  ]);

  // derive a user/patient id to filter user-specific data
  const userId =
    (user as any)?.id ||
    (patientProfile as any)?.user ||
    (patientProfile as any)?.id ||
    (patientConfig as any)?.data?.user ||
    (patientConfig as any)?.user;

  // helper to decide if a record belongs to the current user (fallbacks allow items without user fields)
  const matchesUser = (item: any) => {
    if (!userId) return true;
    if ('user' in item && item.user != null) return String(item.user) === String(userId);
    if ('patient' in item && item.patient != null) return String(item.patient) === String(userId);
    // If the record has no user/patient linkage, allow it through so data still displays
    return true;
  };

  const renderTabContent = (headline: string, accent: string) => (
    <div className="space-y-3 rounded-xl border bg-background/80 p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary shadow-inner">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">{headline}</p>
          <p className="text-xs text-muted-foreground">{accent}</p>
        </div>
      </div>
      <div className="grid gap-2 rounded-lg border bg-background p-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Name</span>
          <span className="font-medium truncate">{identity.name}</span>
        </div>
        <Separator />
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Email</span>
          <span className="font-medium truncate">{identity.email}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex-1 space-y-6 p-4 md:p-8 pb-24 md:pb-8 animate-fade-in">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/80 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />

        <div className="relative z-10 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
            <User className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold" data-testid="text-page-title">
                Profile
              </h1>
              <p className="text-white/90 text-lg mt-1">
                Manage your account settings
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-white/20 text-white border-none">
              {user?.role || 'Patient'}
            </Badge>
            <Badge variant="outline" className="border-white/40 text-white">
              {identity.email}
            </Badge>
          </div>
        </div>
      </div>

      {/* Quick glance cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 bg-gradient-to-br from-primary/10 to-primary/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Vitals Logged</p>
              <p className="text-2xl font-bold">{patientVitals.length || 0}</p>
            </div>
            <div className="p-3 rounded-full bg-primary/10 text-primary">
              <HeartPulse className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 bg-gradient-to-br from-secondary/10 to-secondary/5">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Habits</p>
              <p className="text-2xl font-bold">{habits.length || 0}</p>
            </div>
            <div className="p-3 rounded-full bg-secondary/10 text-secondary">
              <Activity className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 bg-gradient-to-br from-emerald-100/60 to-emerald-50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Workouts</p>
              <p className="text-2xl font-bold">{workoutLogs.length || 0}</p>
            </div>
            <div className="p-3 rounded-full bg-emerald-100 text-emerald-700">
              <Dumbbell className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card className="border-2 bg-gradient-to-br from-amber-100/60 to-amber-50">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase text-muted-foreground">Resources Read</p>
              <p className="text-2xl font-bold">{mockConsultations.length || 0}</p>
            </div>
            <div className="p-3 rounded-full bg-amber-100 text-amber-700">
              <BookOpenCheck className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          <Card data-testid="card-user-info" className="border-2 hover:shadow-xl transition-all">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10">
                    <User className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">User Information</CardTitle>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPanelOpen((p) => !p)}
                  className="border-primary/40 text-primary hover:bg-primary/10"
                >
                  {panelOpen ? 'Hide Quick View' : 'Show Quick View'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    data-testid="input-fullname"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    disabled
                    className="bg-muted"
                    data-testid="input-email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    data-testid="input-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    value={formatDate(profile.dateOfBirth)}
                    disabled
                    className="bg-muted"
                    data-testid="input-dob"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card data-testid="card-program-config">
            <CardHeader>
              <CardTitle>Program Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Condition</p>
                  <Badge variant="secondary" className="text-sm">
                    {mockPatient.condition}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Program Duration</p>
                  <p className="font-medium">{mockProgramConfig.programDuration} days</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Start Date</p>
                  <p className="font-medium">{formatDate(mockProgramConfig.startDate)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Days Remaining</p>
                  <p className="font-medium">{mockProgramConfig.remainingDays} days</p>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">Enabled Modules</p>
                <div className="flex flex-wrap gap-2">
                  {mockProgramConfig.modules.map((module) => (
                    <Badge key={module} variant="outline">
                      {module}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={handleSaveProfile} 
              className="flex-1"
              data-testid="button-save-profile"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Profile Changes
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleLogout}
              data-testid="button-logout"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
          </div>

        {/* Right-side dashboard */}
        {panelOpen && (
        <Card className="relative border-2 shadow-lg bg-background overflow-hidden transition-all duration-300 max-h-[72vh]">
          <div className="absolute -left-2 top-6 h-12 w-2 rounded-full bg-primary/70 opacity-80" />
          <CardHeader className="pb-2 relative">
            <div className="flex items-center justify-between gap-3">
              <CardTitle className="text-lg">Patient Dashboard</CardTitle>
              <Badge className="uppercase tracking-wide text-[10px] bg-gradient-to-r from-primary to-secondary text-white border-none shadow-md">
                quick view
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="relative max-h-[65vh] overflow-y-auto space-y-4">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              orientation="vertical"
              className="flex flex-col gap-4"
            >
              <TabsList className="grid w-full sm:grid-cols-2 lg:grid-cols-1 gap-2 bg-transparent p-0">
                {tabItems.map((item) => (
                  <TabsTrigger
                    key={item.value}
                    value={item.value}
                    className="justify-start rounded-lg border bg-card px-3 py-2 text-left shadow-sm data-[state=active]:border-primary data-[state=active]:bg-primary/10 data-[state=active]:text-primary"
                  >
                    <span className="text-sm font-semibold">{item.label}</span>
                  </TabsTrigger>
                ))}
              </TabsList>

          <TabsContent value="info" className="mt-0">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
              {tabItems
                .filter((item) => item.value !== 'info')
                .map((item) => (
                  <button
                    key={item.value}
                    onClick={() => setActiveTab(item.value)}
                    className="flex flex-col gap-1 rounded-lg border-2 border-border/60 bg-card p-4 text-left shadow-md hover:border-primary hover:shadow-lg transition min-h-[110px]"
                  >
                    <span className="text-sm font-semibold text-foreground">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.accent}</span>
                  </button>
                ))}
            </div>
          </TabsContent>

              <TabsContent value="config" className="mt-0">
                {renderBackButton()}
                {patientLoading && <p className="text-sm text-muted-foreground">Loading config...</p>}
                {(patientConfig || mockProgramConfig) && (
                  <div className="mt-3 rounded-lg border bg-card p-4 shadow-md space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-muted-foreground">Patient Config</p>
                        <p className="text-lg font-semibold">Program &amp; modules overview</p>
                      </div>
                      {patientError && (
                        <span className="text-[11px] text-destructive">Failed to load config</span>
                      )}
                    </div>
                    <div className="rounded-lg border bg-muted/10 p-3 grid gap-3 sm:grid-cols-2 text-sm">
                      <div className="space-y-1">
                        <p className="text-muted-foreground text-xs">Name</p>
                        <p className="font-semibold">{identity.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-muted-foreground text-xs">Email</p>
                        <p className="font-semibold">{identity.email}</p>
                      </div>
                    </div>
                    {(() => {
                      const apiCfg: any = (patientConfig as any)?.data || patientConfig || {};
                      const displayPairs = [
                        { label: 'Height', value: apiCfg.height ? `${apiCfg.height}` : '—' },
                        { label: 'Weight', value: apiCfg.weight ? `${apiCfg.weight}` : '—' },
                        { label: 'Age', value: apiCfg.age ? `${apiCfg.age}` : '—' },
                        { label: 'Target Calories', value: apiCfg.target_calories ?? apiCfg.targetCalories ?? '—' },
                        { label: 'User ID', value: apiCfg.user ?? '—' },
                      ];
                      return (
                        <div className="rounded-lg border bg-muted/5 p-3">
                          <div className="grid sm:grid-cols-2 gap-3 text-sm">
                            {displayPairs.map((item) => (
                              <div key={item.label} className="flex justify-between">
                                <span className="text-muted-foreground">{item.label}</span>
                                <span className="font-semibold">{item.value}</span>
                              </div>
                            ))}
                          </div>
                          <Separator className="my-3" />
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Modules</p>
                            <div className="flex flex-wrap gap-2">
                              {(apiCfg.modules || []).length > 0 ? (
                                apiCfg.modules.map((mod: string) => (
                                  <Badge key={mod} variant="outline">{mod}</Badge>
                                ))
                              ) : (
                                <span className="text-xs text-muted-foreground">No modules listed</span>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="vitals" className="mt-0">
                {renderBackButton()}
                {patientLoading && <p className="text-sm text-muted-foreground">Loading vitals...</p>}
                {patientError && <p className="text-xs text-destructive">Failed to load vitals.</p>}
                {renderTabContent("Vital Records", "Weights, sugar, hormones")}
                <div className="mt-3 space-y-2">
                  {patientVitals.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No vitals found.</p>
                  ) : patientVitals.slice(0, 4).map((v: any, idx: number) => (
                    <div key={v.id || idx} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-semibold capitalize">
                          {v.type || v.vital_type || v.name || "Recorded"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {(v.recorded_at || v.recordedAt || v.log_date || v.date || v.created_at)
                            ? formatDate(v.recorded_at || v.recordedAt || v.log_date || v.date || v.created_at)
                            : "â€”"}
                        </span>
                      </div>
                      <p className="text-xl font-bold mt-1">
                        {v.value ?? v.reading ?? v.measure ?? v.result ?? "â€”"}
                        {v.unit ? ` ${v.unit}` : ''}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="habits" className="mt-0">
                {renderBackButton()}
                {habitsLoading && <p className="text-sm text-muted-foreground">Loading habits...</p>}
                {habitsError && <p className="text-xs text-destructive">Failed to load habits.</p>}
                {renderTabContent('Habits', 'Daily streaks & check-ins')}
                <div className="mt-3 space-y-2">
                  {habits.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No habits found.</p>
                  ) : habits
                      .filter((h: any) => matchesUser(h))
                      .slice(0, 4)
                      .map((h: any) => (
                    <div key={h.id || h.name} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">
                          {h.template_title || h.name || h.title || h.template?.title || 'Habit'}
                        </span>
                        {'target' in h && <Badge variant="outline">{h.target}</Badge>}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 space-y-1">
                        <p>Status: {h.completed ? 'Done' : 'Pending'}</p>
                        {h.start_date && (
                          <p>Start: {formatDate ? formatDate(h.start_date) : h.start_date}</p>
                        )}
                        {h.template?.description && <p className="line-clamp-2">{h.template.description}</p>}
                      </div>
                    </div>
                  ))}
                </div>
                {habitLogs.length > 0 && (
                  <div className="mt-2 rounded-lg border bg-muted/30 p-3">
                    <p className="text-xs font-semibold mb-2 text-muted-foreground">Recent logs</p>
                    {habitLogs
                      .filter((log: any) => !userId || log.user === userId || log.patient === userId)
                      .slice(0, 3)
                      .map((log: any, i: number) => (
                      <div key={log.id || i} className="text-xs flex justify-between border-b border-muted/30 py-1 last:border-b-0">
                        <span>{log.habit || log.name || 'Habit'}</span>
                        <span className="text-muted-foreground">{formatDate(log.date || log.created_at || '')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="consultations" className="mt-0">
                {renderBackButton()}
                {consultationsLoading && <p className="text-sm text-muted-foreground">Loading consultations...</p>}
                {consultationsError && <p className="text-xs text-destructive">Failed to load consultations.</p>}
                {renderTabContent('Consultations', 'Sessions & status')}
                <div className="mt-3 space-y-2">
                  {(consultations.length ? consultations : mockConsultations)
                    .filter((c: any) => !userId || c.user === userId || c.patient === userId)
                    .slice(0, 4)
                    .map((c: any) => (
                    <div key={c.id} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{c.reason || c.doctorName || 'Consultation'}</span>
                        <Badge variant="outline">{c.status || 'Pending'}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {c.date ? formatDate(c.date) : c.scheduledDate ? formatDate(c.scheduledDate) : 'Scheduled'}
                      </p>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="workouts" className="mt-0">
                {renderBackButton()}
                {fitnessLoading && <p className="text-sm text-muted-foreground">Loading workout logs...</p>}
                {fitnessError && <p className="text-xs text-destructive">Failed to load workout logs.</p>}
                {renderTabContent('Workout Logs', 'Plans & exercises')}
                <div className="mt-3 space-y-2">
                  {workoutLogs.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No workout logs yet.</p>
                  ) : workoutLogs
                      .filter((w: any) => !userId || w.user === userId || w.patient === userId)
                      .slice(0, 4)
                      .map((w: any) => (
                    <div key={w.id || w.date} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{w.title || 'Workout'}</span>
                        {w.duration && <span className="text-xs text-muted-foreground">{w.duration} mins</span>}
                      </div>
                      {w.date && <p className="text-xs text-muted-foreground mt-1">{formatDate(w.date)}</p>}
                      {renderKeyValues(w)}
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="meditation" className="mt-0">
                {renderBackButton()}
                {meditationLoading && <p className="text-sm text-muted-foreground">Loading sessions...</p>}
                {meditationError && <p className="text-xs text-destructive">Failed to load sessions.</p>}
                {renderTabContent('Meditation Sessions', 'Breath & calm')}
                <div className="mt-3 space-y-2">
                  {sessions.filter((s: any) => !userId || s.user === userId || s.patient === userId).length === 0 ? (
                    <p className="text-xs text-muted-foreground">No sessions yet.</p>
                  ) : sessions
                      .filter((s: any) => !userId || s.user === userId || s.patient === userId)
                      .slice(0, 4)
                      .map((s: any) => (
                    <div key={s.id || s.date} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{s.title || 'Session'}</span>
                        {s.duration && <span className="text-xs text-muted-foreground">{s.duration} mins</span>}
                      </div>
                      {s.date && <p className="text-xs text-muted-foreground mt-1">{formatDate(s.date)}</p>}
                      {renderKeyValues(s)}
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="health" className="mt-0">
                {renderBackButton()}
                {healthLoading && <p className="text-sm text-muted-foreground">Loading health metrics...</p>}
                {healthError && <p className="text-xs text-destructive">Failed to load health metrics.</p>}
                {renderTabContent('Health Metrics', 'Trends & insights')}
                <div className="mt-3 space-y-2">
                  {vitalLogs.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No health metrics yet.</p>
                  ) : vitalLogs
                      .filter((log: any) => !userId || log.user === userId || log.patient === userId)
                      .slice(0, 4)
                      .map((log: any, idx: number) => (
                    <div key={log.id || idx} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{log.type || 'Vitals'}</span>
                        {log.recorded_at && <span className="text-xs text-muted-foreground">{formatDate(log.recorded_at)}</span>}
                      </div>
                      {renderKeyValues(log)}
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="meals" className="mt-0">
                {renderBackButton()}
                {nutritionLoading && <p className="text-sm text-muted-foreground">Loading meal logs...</p>}
                {nutritionError && <p className="text-xs text-destructive">Failed to load meal logs.</p>}
                {renderTabContent('Meal Logs', 'Nutrition snapshots')}
                <div className="mt-3 space-y-2">
                  {mealLogs.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No meal logs yet.</p>
                  ) : mealLogs
                      .filter((m: any) => !userId || m.user === userId || m.patient === userId)
                      .slice(0, 4)
                      .map((m: any) => (
                    <div key={m.id || m.date} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{m.meal || m.title || 'Meal'}</span>
                        {m.calories && <Badge variant="outline">{m.calories} kcal</Badge>}
                      </div>
                      {m.date && <p className="text-xs text-muted-foreground mt-1">{formatDate(m.date)}</p>}
                      {renderKeyValues(m)}
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="calories" className="mt-0">
                {renderBackButton()}
                {nutritionLoading && <p className="text-sm text-muted-foreground">Loading calorie entries...</p>}
                {nutritionError && <p className="text-xs text-destructive">Failed to load calorie entries.</p>}
                {renderTabContent('Calorie Entries', 'Daily intake')}
                <div className="mt-3 space-y-2">
                  {mealLogs.length === 0 ? (
                    <p className="text-xs text-muted-foreground">No calorie entries yet.</p>
                  ) : mealLogs
                      .filter((entry: any) => !userId || entry.user === userId || entry.patient === userId)
                      .slice(0, 4)
                      .map((entry: any) => (
                    <div key={entry.id || entry.date} className="rounded-lg border bg-background p-3 text-sm">
                      <div className="flex justify-between">
                        <span className="font-medium">{entry.meal || entry.title || 'Entry'}</span>
                        {entry.calories && <Badge variant="secondary">{entry.calories} kcal</Badge>}
                      </div>
                      {entry.date && <p className="text-xs text-muted-foreground mt-1">{formatDate(entry.date)}</p>}
                      {renderKeyValues(entry)}
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        )}
      </div>
    </div>
  );
}

