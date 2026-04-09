import { cn } from "@/lib/utils";
import type { AdminTableColumn } from "@/types/admin";

export function ContentListTable<Row extends { id: string }>({
  columns,
  rows,
  emptyMessage = "No content available.",
}: {
  columns: AdminTableColumn<Row>[];
  rows: Row[];
  emptyMessage?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-[#cfded5] bg-white px-6 py-10 text-sm text-[#658276]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-[#d7e4dd] bg-white shadow-[0_14px_30px_rgba(18,47,40,0.05)]">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-[#f4faf6] text-xs uppercase tracking-[0.18em] text-[#658276]">
          <tr>
            {columns.map((column) => (
              <th key={column.header} className={cn("px-5 py-4", column.className)}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-[#edf3ef]">
              {columns.map((column) => (
                <td key={`${row.id}-${column.header}`} className={cn("px-5 py-4 align-top", column.className)}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
