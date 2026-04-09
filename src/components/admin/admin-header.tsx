export function AdminHeader() {
  return (
    <header className="flex items-center justify-between border-b border-[#dce7df] bg-white/80 px-6 py-4 backdrop-blur">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-[#658276]">Internal</p>
        <h2 className="mt-1 text-lg font-semibold text-[#17362f]">Admin workspace</h2>
      </div>
      <div className="rounded-full border border-[#c9ddd4] bg-[#f4faf6] px-4 py-2 text-sm text-[#376355]">
        Protected area
      </div>
    </header>
  );
}
