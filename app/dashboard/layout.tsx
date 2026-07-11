import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/api-auth";
import { DashboardShell, type NavItem } from "@/components/dashboard/shell";

export const dynamic = "force-dynamic";

const NAV: NavItem[] = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/dashboard/profile", label: "Profile", icon: "User" },
  { href: "/dashboard/applications", label: "Applications", icon: "ClipboardList" },
  { href: "/dashboard/universities", label: "Universities", icon: "Building2" },
  { href: "/dashboard/scholarships", label: "Scholarships", icon: "Award" },
  { href: "/dashboard/documents", label: "Documents", icon: "FileText" },
  { href: "/dashboard/payments", label: "Payments", icon: "ScrollText" },
  { href: "/dashboard/notifications", label: "Notifications", icon: "Bell" },
  { href: "/dashboard/settings", label: "Settings", icon: "Settings" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login?callbackUrl=/dashboard");

  return (
    <DashboardShell
      items={NAV}
      title="Student Dashboard"
      user={{ name: user.name, email: user.email, role: user.role }}
    >
      {children}
    </DashboardShell>
  );
}
