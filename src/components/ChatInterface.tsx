
import { useState } from 'react';
import { ChatSidebar } from './ChatSidebar';
import { ChatPanel } from './ChatPanel';

export const ChatInterface = () => {
  const [selectedSessionId, setSelectedSessionId] = useState<string | undefined>('1');
  
  const handleSelectSession = (sessionId: string) => {
    setSelectedSessionId(sessionId);
  };
  
  const handleNewChat = () => {
    // In a real app, we would create a new session here
    // For now, we'll just clear the selected session
    setSelectedSessionId(undefined);
  };
  
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <ChatSidebar 
        onSelectSession={handleSelectSession}
        onNewChat={handleNewChat}
        selectedSessionId={selectedSessionId}
      />
      <ChatPanel 
        sessionId={selectedSessionId}
        className="flex-1"
      />
    </div>
  );
};
