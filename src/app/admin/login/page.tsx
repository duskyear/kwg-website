import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { signInAdminAction } from "@/app/admin/actions";

export default function AdminLoginPage() {
  const bootstrapEmail = process.env.ADMIN_BOOTSTRAP_EMAIL ?? "";

  return (
    <div className="flex min-h-[calc(100vh-8rem)] items-center justify-center px-6 py-10">
      <div className="w-full max-w-lg rounded-[2rem] border border-[#d7e4dd] bg-white p-8 shadow-[0_24px_70px_rgba(18,47,40,0.12)]">
        <Badge>Admin Login</Badge>
        <h1 className="mt-4 text-3xl font-semibold text-[#17362f]">Sign in to CMS</h1>
        <p className="mt-3 text-sm leading-6 text-[#587266]">
          Use the Supabase account for the internal admin workspace.
        </p>
        <form action={signInAdminAction} className="mt-6 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#17362f]">Email</span>
            <input
              name="email"
              type="email"
              defaultValue={bootstrapEmail}
              className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
            />
          </label>
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#17362f]">Password</span>
            <input
              name="password"
              type="password"
              placeholder="Enter the Supabase password"
              className="w-full rounded-2xl border border-[#cfded5] bg-[#f8fbf9] px-4 py-3 text-sm outline-none focus:border-[#8cb09c]"
            />
          </label>
          <div className="flex gap-3">
            <Button type="submit" variant="primary">
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
