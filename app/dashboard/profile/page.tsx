import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/api-auth";
import { ProfileForm } from "./profile-form";

export const dynamic = "force-dynamic";

export default async function ProfilePage() {
  const user = await getSessionUser();
  if (!user) return null;

  const dbUser = await prisma.user.findUnique({
    where: { id: user.id },
    include: { profile: true },
  });

  return (
    <ProfileForm
      initial={{
        name: dbUser?.name ?? "",
        phone: dbUser?.profile?.phone ?? "",
        dateOfBirth: dbUser?.profile?.dateOfBirth
          ? dbUser.profile.dateOfBirth.toISOString().slice(0, 10)
          : "",
        nationality: dbUser?.profile?.nationality ?? "",
        gender: dbUser?.profile?.gender ?? "",
        address: dbUser?.profile?.address ?? "",
        city: dbUser?.profile?.city ?? "",
        country: dbUser?.profile?.country ?? "",
        bio: dbUser?.profile?.bio ?? "",
        educationLevel: dbUser?.profile?.educationLevel ?? "",
        gpa: dbUser?.profile?.gpa ?? "",
        intendedIntake: dbUser?.profile?.intendedIntake ?? "",
      }}
    />
  );
}
