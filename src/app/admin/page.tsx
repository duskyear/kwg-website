import { DashboardCards } from "@/components/admin/dashboard-cards";
import { Badge } from "@/components/ui/badge";
import {
  buildDashboardSummary,
  getAdminCases,
  getAdminNews,
  getAdminProductCategories,
  getAdminProducts,
  isVisibleProductCategoryRecord,
} from "@/lib/admin/queries";

export default function AdminDashboardPage() {
  return <AdminDashboardContent />;
}

async function AdminDashboardContent() {
  const [products, cases, news, productCategories] = await Promise.all([
    getAdminProducts(),
    getAdminCases(),
    getAdminNews(),
    getAdminProductCategories(),
  ]);

  const summary = buildDashboardSummary({
    products: products.length,
    cases: cases.length,
    news: news.length,
    productMatrix: productCategories.filter(isVisibleProductCategoryRecord).length,
    drafts:
      products.filter((item) => !item.is_published).length +
      cases.filter((item) => !item.is_published).length +
      news.filter((item) => !item.is_published).length,
  });

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-[#d7e4dd] bg-white p-6 shadow-[0_20px_60px_rgba(18,47,40,0.08)]">
        <Badge>Dashboard</Badge>
        <h1 className="mt-4 text-3xl font-semibold">Content overview</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#587266]">
          Manage site content, images, and settings from the internal CMS.
        </p>
      </section>

      <DashboardCards items={summary} />
    </div>
  );
}
