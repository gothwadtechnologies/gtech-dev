
import React, { useState } from 'react';
import { Search, Send, Plus, Paperclip } from 'lucide-react';

const ChatScreen: React.FC = () => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [chats] = useState([
    { id: '1', name: 'Gothwad Team Devs', lastMsg: 'The API is down on dev server', time: '12:45 PM', unread: 3, type: 'group' },
    { id: '2', name: 'Sarah (Founder)', lastMsg: 'Did you check the new APK?', time: 'Yesterday', unread: 0, type: 'direct' },
    { id: '3', name: 'Internal Testers', lastMsg: 'Login loop bug fixed.', time: 'Wed', unread: 0, type: 'group' },
    { id: '4', name: 'Rajesh (Web Lead)', lastMsg: 'SSL renewed for client A', time: 'Mon', unread: 1, type: 'direct' },
  ]);

  if (activeChat) {
    return (
      <div className="flex flex-col h-full bg-m3-container">
        <div className="p-4 bg-surface border-b border-gray-100 flex items-center gap-4">
          <button onClick={() => setActiveChat(null)} className="text-secondary font-bold">Back</button>
          <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
            <img src={`https://picsum.photos/seed/${activeChat}/100`} alt="" />
          </div>
          <div>
            <h3 className="font-bold text-secondary">Chat Session</h3>
            <p className="text-[10px] text-green-500 font-bold uppercase">Online</p>
          </div>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-m3-md max-w-[80%] shadow-sm border border-gray-50">
              <p className="text-sm">Hey team, how's the progress on the mobile app update?</p>
              <span className="text-[10px] text-gray-400 mt-1 block">10:20 AM</span>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="bg-primary text-white p-3 rounded-m3-md max-w-[80%] shadow-md">
              <p className="text-sm">Almost done with the auth module. Just testing the Google login flow now.</p>
              <span className="text-[10px] text-white/70 mt-1 block">10:22 AM</span>
            </div>
          </div>
        </div>

        <div className="p-4 bg-surface flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-primary transition-colors"><Paperclip size={24} /></button>
          <input 
            type="text" 
            placeholder="Message..." 
            className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button className="p-2 w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Send size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="p-4">
        <div className="bg-gray-100 rounded-full flex items-center px-4 py-2 gap-3 mb-4">
          <Search size={20} className="text-gray-400" />
          <input type="text" placeholder="Search conversations..." className="bg-transparent border-none outline-none flex-1 text-sm" />
        </div>

        <div className="space-y-1">
          {chats.map((chat) => (
            <button 
              key={chat.id} 
              onClick={() => setActiveChat(chat.id)}
              className="w-full flex items-center gap-4 p-4 rounded-m3 transition-colors active:bg-gray-50 text-left"
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 overflow-hidden shadow-inner">
                  <img src={`https://picsum.photos/seed/${chat.id}/200`} alt="" />
                </div>
                {chat.type === 'group' && (
                    <div className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-lg border-2 border-white">
                        <Plus size={10} className="text-white" />
                    </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold text-secondary truncate">{chat.name}</h3>
                  <span className={`text-[10px] ${chat.unread > 0 ? 'text-primary font-bold' : 'text-gray-400'}`}>{chat.time}</span>
                </div>
                <p className={`text-sm truncate ${chat.unread > 0 ? 'text-secondary font-bold' : 'text-gray-400'}`}>
                  {chat.lastMsg}
                </p>
              </div>
              {chat.unread > 0 && (
                <div className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-primary/20">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
      
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-secondary text-white rounded-2xl shadow-xl flex items-center justify-center z-40">
        <MessageSquareIcon size={24} />
      </button>
    </div>
  );
};

const MessageSquareIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
);

export default ChatScreen;
