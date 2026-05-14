import { redirect } from "next/navigation";
import { User } from "@supabase/supabase-js";
import { getCurrentUser } from "@/lib/auth/getCurrentUser";

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/admin/login");
  }

  return user;
}
