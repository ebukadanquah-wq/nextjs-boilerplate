import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/api-auth";
import { isCloudinaryConfigured, signUpload } from "@/lib/cloudinary";

// Returns signed parameters so the browser can upload a file directly to
// Cloudinary without exposing the API secret.
export async function POST() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (!isCloudinaryConfigured) {
    return NextResponse.json(
      {
        error:
          "Cloudinary is not configured. Set CLOUDINARY_* env vars to enable uploads.",
      },
      { status: 501 },
    );
  }

  return NextResponse.json(signUpload(`dq-enroll/${user.id}`));
}
