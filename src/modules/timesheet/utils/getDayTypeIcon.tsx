import {
  BriefcaseBusiness,
  CalendarCheck,
  CircleDashed,
  GraduationCap,
  HeartPulse,
  Home,
  Plane,
  Umbrella,
} from 'lucide-react';

export function getDayTypeIcon(dayType: string | null) {
  const key = dayType?.toLowerCase();
  switch (key) {
    case 'arbeitstag':
      return <BriefcaseBusiness className="w-4 h-4 text-muted-foreground" />;
    case 'wochenende':
      return <Home className="w-4 h-4 text-muted-foreground" />;
    case 'urlaub':
      return <Umbrella className="w-4 h-4 text-muted-foreground" />;
    case 'feiertag':
      return <CalendarCheck className="w-4 h-4 text-muted-foreground" />;
    case 'krankschreibung':
      return <HeartPulse className="w-4 h-4 text-muted-foreground" />;
    case 'halber arbeitstag':
      return <CircleDashed className="w-4 h-4 text-muted-foreground" />;
    case 'dienstreise':
      return <Plane className="w-4 h-4 text-muted-foreground" />;
    case 'weiterbildung':
      return <GraduationCap className="w-4 h-4 text-muted-foreground" />;
    default:
      return null;
  }
}
