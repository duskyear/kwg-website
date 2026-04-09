import type { ReactNode } from "react";

import { AdminHeader } from "./admin-header";
import { AdminSidebar } from "./admin-sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#eef4ef] text-[#17362f]">
      <div className="grid min-h-screen grid-cols-[16rem_1fr]">
        <AdminSidebar />
        <div className="flex min-h-screen flex-col">
          <AdminHeader />
          <main className="flex-1 px-6 py-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
