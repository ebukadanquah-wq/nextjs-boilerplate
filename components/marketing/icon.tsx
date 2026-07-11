import {
  GraduationCap,
  ClipboardList,
  FileText,
  Award,
  Plane,
  MessageCircle,
  Sparkles,
  LifeBuoy,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  GraduationCap,
  ClipboardList,
  FileText,
  Award,
  Plane,
  MessageCircle,
  Sparkles,
  LifeBuoy,
  ShieldCheck,
  TrendingUp,
};

export function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? Sparkles;
  return <Icon className={className} />;
}
