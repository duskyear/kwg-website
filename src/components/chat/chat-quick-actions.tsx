type Props = {
  actions: readonly string[];
  onAction: (action: string) => void;
};

export function ChatQuickActions({ actions, onAction }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {actions.map((action) => (
        <button
          key={action}
          type="button"
          className="rounded-full border border-[#d7e2dc] bg-white px-3 py-2 text-xs font-semibold text-[#17362f] transition hover:bg-[#f4f7f4]"
          onClick={() => onAction(action)}
        >
          {action}
        </button>
      ))}
    </div>
  );
}

