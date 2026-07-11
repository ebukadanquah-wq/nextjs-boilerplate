import Link from "next/link";
import { getSessionUser } from "@/lib/api-auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/dashboard/widgets";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const user = await getSessionUser();
  if (!user) return null;

  return (
    <div>
      <PageHeader title="Settings" description="Manage your account." />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Name:</span> {user.name}
            </p>
            <p>
              <span className="text-muted-foreground">Email:</span> {user.email}
            </p>
            <p>
              <span className="text-muted-foreground">Role:</span> {user.role}
            </p>
            <Link href="/dashboard/profile">
              <Button variant="outline" size="sm" className="mt-3">
                Edit profile
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              To change your password, use the password reset flow.
            </p>
            <Link href="/forgot-password">
              <Button variant="outline" size="sm">
                Reset password
              </Button>
            </Link>
            {/* TODO (Phase 2): 2FA, notification preferences, language, delete account */}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
