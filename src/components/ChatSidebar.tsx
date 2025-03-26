
import { useState } from 'react';
import { PlusCircle, MessageSquare, ChevronLeft, ChevronRight, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';

export type ChatSession = {
  id: string;
  title: string;
  timestamp: Date;
  preview: string;
};

const mockChatSessions: ChatSession[] = [
  {
    id: '1',
    title: 'Travel recommendations',
    timestamp: new Date(2023, 5, 15),
    preview: 'I need recommendations for...'
  },
  {
    id: '2',
    title: 'Recipe help',
    timestamp: new Date(2023, 5, 16),
    preview: 'Can you suggest a recipe for...'
  },
  {
    id: '3',
    title: 'Coding assistance',
    timestamp: new Date(2023, 5, 17),
    preview: 'How do I implement a...'
  }
];

type ChatSidebarProps = {
  onSelectSession: (sessionId: string) => void;
  onNewChat: () => void;
  selectedSessionId?: string;
  className?: string;
};

export const ChatSidebar = ({ 
  onSelectSession, 
  onNewChat, 
  selectedSessionId,
  className 
}: ChatSidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [sessions] = useState<ChatSession[]>(mockChatSessions);
  
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <div className={cn(
      "relative flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
      isCollapsed ? "w-[60px]" : "w-[280px]",
      className
    )}>
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!isCollapsed && <h2 className="text-lg font-medium">Chats</h2>}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="ml-auto"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>
      
      <div className="p-2">
        <Button
          onClick={onNewChat}
          className={cn(
            "w-full justify-start gap-2 bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90",
            isCollapsed && "justify-center px-2"
          )}
        >
          <PlusCircle size={18} />
          {!isCollapsed && <span>New Chat</span>}
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto py-2">
        {sessions.map((session) => (
          <div
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={cn(
              "sidebar-item sidebar-item-hover cursor-pointer group",
              session.id === selectedSessionId && "sidebar-item-active",
              isCollapsed && "justify-center px-2"
            )}
          >
            <MessageSquare size={isCollapsed ? 18 : 16} />
            {!isCollapsed && (
              <>
                <div className="flex-1 truncate">
                  <div className="font-medium truncate">{session.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {session.preview}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100 h-6 w-6"
                >
                  <Trash2 size={14} />
                </Button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
