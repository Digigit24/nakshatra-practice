import { Link, useLocation } from 'wouter';
import {
  Home,
  CalendarCheck,
  Heart,
  Calendar,
  User,
  LogOut,
  Apple,
  Dumbbell,
  Target,
  Brain,
} from 'lucide-react';
import { useEffect } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockPatient } from '@/lib/mockData';
import { usePatients } from '@/hooks/usePatients';
import { useAuth } from '@/contexts/AuthContext';
import { useConsultations } from '@/hooks/useConsultations';
import { useFitness } from '@/hooks/useFitness';
import { useHealth } from '@/hooks/useHealth';
import { useHabits } from '@/hooks/useHabits';
import { useMeditation } from '@/hooks/useMeditation';
import { useNutrition } from '@/hooks/useNutrition';

const mainNavItems = [
  { title: 'Dashboard Home', href: '/dashboard/home', icon: Home },
];

// new side pannel components

const Information = [
  { key: 'config', title: 'Patient config', href: '/dashboard/config', icon: Apple },
  { key: 'vitals', title: 'Vital records', href: '/dashboard/fitness', icon: Dumbbell },
  { key: 'habits', title: 'Habits', href: '/dashboard/habits', icon: Target },
  { key: 'consultations', title: 'Consultations', href: '/dashboard/consultations', icon: Brain },
  { key: 'workouts', title: 'Workout logs', href: '/dashboard/workouts', icon: Brain },
  { key: 'meditation', title: 'Meditation sessions', href: '/dashboard/meditation', icon: Brain },
  { key: 'health', title: 'Health metrics', href: '/dashboard/health', icon: Brain },
  { key: 'meals', title: 'Meal logs', href: '/dashboard/meals', icon: Brain },
  { key: 'calories', title: 'Calorie entries', href: '/dashboard/calories', icon: Brain },

];

// end of customized pannel


const profileNavItems = [
  { title: 'Profile', href: '/dashboard/profile', icon: User },
];

export function AppSidebar() {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const {
    profile: patientProfile,
    config: patientConfig,
    vitals: patientVitals,
    fetchProfile,
    fetchConfig,
    fetchVitals,
  } = usePatients();
  const { consultations, fetchConsultations } = useConsultations();
  const { workoutLogs, fetchWorkoutLogs } = useFitness();
  const { vitalLogs, fetchVitalLogs } = useHealth();
  const { habits, fetchHabits } = useHabits();
  const { sessions, fetchSessions } = useMeditation();
  const { mealLogs, fetchMealLogs } = useNutrition();

  const handleLogout = () => {
    logout();
    setLocation('/login');
  };

  useEffect(() => {
    fetchConfig();
    fetchVitals();
    fetchHabits();
    fetchConsultations();
    fetchWorkoutLogs();
    fetchSessions();
    fetchVitalLogs();
    fetchMealLogs();
  }, [
    fetchConfig,
    fetchVitals,
    fetchHabits,
    fetchConsultations,
    fetchWorkoutLogs,
    fetchSessions,
    fetchVitalLogs,
    fetchMealLogs,
    fetchProfile,
  ]);

  const infoCounts: Record<string, number> = {
    config: patientConfig ? 1 : 0,
    vitals: patientVitals.length || 0,
    habits: habits.length || 0,
    consultations: consultations.length || 0,
    workouts: workoutLogs.length || 0,
    meditation: sessions.length || 0,
    health: vitalLogs.length || 0,
    meals: mealLogs.length || 0,
    calories: mealLogs.length || 0,
  };

  const displayName =
    user?.full_name ||
    user?.fullName ||
    (patientProfile as any)?.full_name ||
    (patientProfile as any)?.fullName ||
    mockPatient.fullName;
  const displayEmail =
    user?.email ||
    (patientProfile as any)?.email ||
    mockPatient.email;
  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Heart className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold" data-testid="text-app-name">Nakshatra</span>
            <span className="text-xs text-muted-foreground">Health Program</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Dashboard</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href || (item.href === '/dashboard/home' && location === '/')}
                  >
                    <Link href={item.href} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Information</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {Information.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href}
                  >
                    <Link href={item.href} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                      {item.key && (
                        <span className="ml-auto text-xs text-muted-foreground">
                          {infoCounts[item.key] ?? 0}
                        </span>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {profileNavItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.href}
                  >
                    <Link href={item.href} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarSeparator className="mb-4" />
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            <AvatarImage src="" alt={displayName} />
            <AvatarFallback>
              {initials || 'U'}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-1 flex-col overflow-hidden">
            <span className="truncate text-sm font-medium" data-testid="text-user-name">
              {displayName}
            </span>
            <span className="truncate text-xs text-muted-foreground" data-testid="text-user-email">
              {displayEmail}
            </span>
          </div>
          <SidebarMenuButton
            asChild
            className="h-9 w-9 p-0"
          >
            <button onClick={handleLogout} data-testid="button-logout" aria-label="Logout">
              <LogOut className="h-4 w-4" />
            </button>
          </SidebarMenuButton>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
