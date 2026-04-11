import type { ChatMessage } from "@/types/chat";

import { ChatMessageItem } from "./chat-message-item";

type Props = {
  messages: ChatMessage[];
};

export function ChatMessageList({ messages }: Props) {
  return (
    <div className="flex max-h-[18rem] flex-col gap-3 overflow-auto pr-1">
      {messages.map((message) => (
        <ChatMessageItem key={message.id} message={message} />
      ))}
    </div>
  );
}

