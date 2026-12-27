import {
  ArrowRight, CalendarDays, Check, ClipboardList, HeartHandshake,
  MonitorSmartphone, ShieldCheck, UserRound, Video, Phone,
  Menu, X, ChevronDown, Play, Stethoscope, Sparkles, Clock3,
} from "lucide-react";

export {
  ArrowRight, CalendarDays, Check, ClipboardList, HeartHandshake,
  MonitorSmartphone, ShieldCheck, UserRound, Video, Phone,
  Menu, X, ChevronDown, Play, Stethoscope, Sparkles, Clock3,
};

export function FeatureIcon({ name }: { name: string }) {
  const className = "h-6 w-6";
  switch (name) {
    case "user": return <UserRound className={className} />;
    case "clipboard": return <ClipboardList className={className} />;
    case "calendar": return <CalendarDays className={className} />;
    case "heart": return <HeartHandshake className={className} />;
    case "shield": return <ShieldCheck className={className} />;
    default: return <MonitorSmartphone className={className} />;
  }
}
