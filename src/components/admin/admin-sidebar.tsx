import { KwgLogo } from "@/components/site/kwg-logo";
import Link from "next/link";

const navItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/product-categories", label: "Product Matrix" },
  { href: "/admin/cases", label: "Cases" },
  { href: "/admin/news", label: "News" },
  { href: "/admin/site-content", label: "Site content" },
  { href: "/admin/site-settings", label: "Site settings" },
  { href: "/admin/media", label: "Media" },
];

export function AdminSidebar() {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-white/10 bg-[#10211e] px-5 py-6 text-white">
      <div className="mb-8">
        <KwgLogo className="inline-flex h-10 w-[72px] items-center" />
        <h1 className="mt-2 text-lg font-semibold">CMS Admin</h1>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-2xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/8 hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
