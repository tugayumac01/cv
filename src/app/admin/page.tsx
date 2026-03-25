import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminPanel } from "@/components/admin/admin-panel";
import { getSessionName, verifySessionToken } from "@/lib/admin-auth";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getSessionName())?.value;

  if (!verifySessionToken(token)) {
    redirect("/admin/login");
  }

  return <AdminPanel />;
}
