
import { cn } from '@/lib/utils';
import { User, Bot } from 'lucide-react';

export type MessageRole = 'user' | 'bot';

export type Message = {
  id: string;
  content: string;
  role: MessageRole;
  timestamp: Date;
};

interface ChatMessageProps {
  message: Message;
  isLast?: boolean;
}

export const ChatMessage = ({ message, isLast }: ChatMessageProps) => {
  const isUser = message.role === 'user';
  
  return (
    <div 
      className={cn(
        "flex gap-3 px-4 py-6 message-transition animate-fade-in",
        isUser ? "bg-transparent" : "bg-chat-bot",
        isLast && "mb-24"
      )}
    >
      <div className={cn(
        "flex-shrink-0 flex items-center justify-center rounded-full w-8 h-8",
        isUser ? "bg-chat-user text-chat-user-foreground" : "bg-muted"
      )}>
        {isUser ? <User size={16} /> : <Bot size={16} />}
      </div>
      
      <div className="flex-1 max-w-3xl">
        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
      </div>
    </div>
  );
};
