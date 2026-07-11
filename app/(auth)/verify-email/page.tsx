import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string; email?: string }>;
}) {
  const { token, email } = await searchParams;

  if (!token || !email) {
    return (
      <div>
        <h1 className="text-2xl font-bold">Verify your email</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Open the verification link we emailed you to activate your account.
        </p>
        <Link href="/login">
          <Button variant="outline" className="mt-6 w-full">
            Back to sign in
          </Button>
        </Link>
      </div>
    );
  }

  // The API verify route performs the update and redirects to /login.
  const url = `/api/auth/verify?token=${encodeURIComponent(token)}&email=${encodeURIComponent(email)}`;
  return (
    <div>
      <h1 className="text-2xl font-bold">Verifying…</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Click below to confirm your email address.
      </p>
      <a href={url}>
        <Button variant="gold" className="mt-6 w-full">
          Verify my email
        </Button>
      </a>
    </div>
  );
}
