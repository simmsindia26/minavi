
import {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  HeartHandshake,
  MonitorSmartphone,
  ShieldCheck,
  UserRound,
  Video,
  Phone,
  Menu,
  X,
  ChevronDown,
  Play,
  Stethoscope,
  Sparkles,
  Clock3,
  Activity,
  HeartPulse,
  Leaf,
  ShieldPlus,
  MapPin,
  Languages,
  ChevronRight,
  BadgeCheck,
  Brain,
  Baby,
  Bone,
  Flower2,
  Microscope,
  CircleCheck,
  Quote,
  Mail,
  PhoneCall,
} from "lucide-react";

export {
  ArrowRight,
  CalendarDays,
  Check,
  ClipboardList,
  HeartHandshake,
  MonitorSmartphone,
  ShieldCheck,
  UserRound,
  Video,
  Phone,
  Menu,
  X,
  ChevronDown,
  Play,
  Stethoscope,
  Sparkles,
  Clock3,
  Activity,
  HeartPulse,
  Leaf,
  ShieldPlus,
  MapPin,
  Languages,
  ChevronRight,
  BadgeCheck,
  Brain,
  Baby,
  Bone,
  Flower2,
  Microscope,
  CircleCheck,
  Quote,
  Mail,
  PhoneCall,
};

export function FeatureIcon({ name }: { name: string }) {
  const className = "h-6 w-6";

  switch (name) {
    case "user":
      return <UserRound className={className} />;
    case "clipboard":
      return <ClipboardList className={className} />;
    case "calendar":
      return <CalendarDays className={className} />;
    case "heart":
      return <HeartHandshake className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "leaf":
      return <Leaf className={className} />;
    case "monitor":
      return <MonitorSmartphone className={className} />;
    default:
      return <HeartPulse className={className} />;
  }
}
