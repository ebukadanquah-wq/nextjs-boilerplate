import { redirect } from "next/navigation";
import { getSessionUser, isStaff } from "@/lib/api-auth";
import { DashboardShell, type NavItem } from "@/components/dashboard/shell";

export const dynamic = "force-dynamic";

const NAV: NavItem[] = [
  { href: "/admin", label: "Analytics", icon: "BarChart3" },
  { href: "/admin/students", label: "Students", icon: "Users" },
  { href: "/admin/universities", label: "Universities", icon: "Building2" },
  { href: "/admin/countries", label: "Countries", icon: "Globe2" },
  { href: "/admin/applications", label: "Applications", icon: "ClipboardList" },
  { href: "/admin/documents", label: "Documents", icon: "FileText" },
  { href: "/admin/scholarships", label: "Scholarships", icon: "Award" },
  { href: "/admin/testimonials", label: "Testimonials", icon: "MessageSquareQuote" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();
  if (!user) redirect("/login?callbackUrl=/admin");
  if (!isStaff(user.role)) redirect("/dashboard");

  return (
    <DashboardShell
      items={NAV}
      title="Admin Dashboard"
      user={{ name: user.name, email: user.email, role: user.role }}
    >
      {children}
    </DashboardShell>
  );
}
