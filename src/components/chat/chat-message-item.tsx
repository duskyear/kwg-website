import type { ChatMessage } from "@/types/chat";

type Props = {
  message: ChatMessage;
};

export function ChatMessageItem({ message }: Props) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
          isUser ? "bg-[#136E5C] text-white" : "bg-[#eef3ef] text-[#17362f]"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

