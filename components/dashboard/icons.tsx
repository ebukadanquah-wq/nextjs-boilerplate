import {
  LayoutDashboard,
  User,
  ClipboardList,
  Building2,
  Award,
  FileText,
  Bell,
  Settings,
  Users,
  Globe2,
  BarChart3,
  MessageSquareQuote,
  ScrollText,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  User,
  ClipboardList,
  Building2,
  Award,
  FileText,
  Bell,
  Settings,
  Users,
  Globe2,
  BarChart3,
  MessageSquareQuote,
  ScrollText,
};

export function DynamicDashIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? LayoutDashboard;
  return <Icon className={className} />;
}
