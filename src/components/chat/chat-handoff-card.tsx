type Props = {
  title: string;
  body: string;
  requestQuoteLabel: string;
  contactLabel: string;
  onRequestQuote: () => void;
  onContactSales: () => void;
};

export function ChatHandoffCard({
  title,
  body,
  requestQuoteLabel,
  contactLabel,
  onRequestQuote,
  onContactSales,
}: Props) {
  return (
    <section className="rounded-3xl border border-[#d7e2dc] bg-[#f7faf7] p-4">
      <h3 className="text-sm font-semibold text-[#17362f]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#587266]">{body}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="rounded-full bg-[#136E5C] px-3 py-2 text-xs font-semibold text-white"
          onClick={onRequestQuote}
        >
          {requestQuoteLabel}
        </button>
        <button
          type="button"
          className="rounded-full border border-[#d7e2dc] bg-white px-3 py-2 text-xs font-semibold text-[#17362f]"
          onClick={onContactSales}
        >
          {contactLabel}
        </button>
      </div>
    </section>
  );
}

