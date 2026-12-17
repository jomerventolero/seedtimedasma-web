import { AdminStudio } from "@/components/admin/AdminStudio";
import { getAdminSession } from "@/lib/admin-auth";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildPageMetadata({
  title: "Admin Studio",
  ogTitle: "SHCI Admin Studio",
  eyebrow: "Church Content & Submissions Portal",
  description: "Private content and submissions studio for Seedtime & Harvest Church International.",
  path: "/admin",
  noIndex: true,
});

export default async function AdminPage() {
  const session = await getAdminSession();
  return (
    <AdminStudio
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email}
    />
  );
}
