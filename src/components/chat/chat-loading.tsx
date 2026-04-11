type Props = {
  label: string;
};

export function ChatLoading({ label }: Props) {
  return (
    <div className="rounded-2xl bg-[#eef3ef] px-4 py-3 text-sm text-[#587266]">
      {label}
    </div>
  );
}

