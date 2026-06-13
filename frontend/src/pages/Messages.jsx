import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { Send, Image as ImageIcon, Search, Phone, Video, MoreVertical, ArrowLeft, Check, CheckCheck, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Messages = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const queryListingId = searchParams.get('listingId');
  
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [isMobileListVisible, setIsMobileListVisible] = useState(true);
  const messagesEndRef = useRef(null);

  // Mocking role
  const isOwner = user?.role === 'owner';
  const currentUserId = user?.id || (isOwner ? 'owner-123' : 'student-123');

  useEffect(() => {
    // Load chats
    const allChats = JSON.parse(localStorage.getItem('chats') || '[]');
    
    // Filter chats based on user involvement
    const myChats = allChats.filter(c => c.studentId === currentUserId || c.ownerId === currentUserId);
    
    // Sort by updated At
    myChats.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    setChats(myChats);

    // Auto-select chat if query param exists or just pick the first one
    if (queryListingId) {
      const existingChat = myChats.find(c => c.listingId === queryListingId);
      if (existingChat) {
        setActiveChat(existingChat.id);
      }
    } else if (myChats.length > 0 && !activeChatId) {
      // setActiveChat(myChats[0].id); // Optional: auto select first
    }
  }, [currentUserId, queryListingId]);

  const activeChat = chats.find(c => c.id === activeChatId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages]);

  const setActiveChat = (id) => {
    setActiveChatId(id);
    setIsMobileListVisible(false);
    
    // Reset unread count for this chat
    const updatedChats = chats.map(c => {
      if (c.id === id) {
        return { ...c, unreadCount: 0 };
      }
      return c;
    });
    
    setChats(updatedChats);
    localStorage.setItem('chats', JSON.stringify(updatedChats));
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChatId) return;

    const msg = {
      id: `msg-${Date.now()}`,
      sender: isOwner ? 'owner' : 'student',
      text: newMessage.trim(),
      timestamp: new Date().toISOString()
    };

    const updatedChats = chats.map(c => {
      if (c.id === activeChatId) {
        return {
          ...c,
          messages: [...c.messages, msg],
          lastMessage: msg.text,
          updatedAt: msg.timestamp
        };
      }
      return c;
    });

    // Bring to top
    updatedChats.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

    setChats(updatedChats);
    localStorage.setItem('chats', JSON.stringify(updatedChats));
    setNewMessage('');
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-[100dvh] bg-slate-950 flex flex-col font-sans text-slate-300 overflow-hidden">
      <Navbar />

      <div className="flex-1 pt-20 px-4 pb-4 md:px-8 max-w-7xl mx-auto w-full flex gap-6">
        
        {/* Left Sidebar - Chat List */}
        <div className={`w-full md:w-80 lg:w-96 flex flex-col glass-card border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl ${!isMobileListVisible ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-5 border-b border-slate-700/50">
            <h1 className="text-2xl font-bold text-white mb-4">Messages</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full bg-slate-900/50 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {chats.length > 0 ? (
              chats.map(chat => (
                <div 
                  key={chat.id}
                  onClick={() => setActiveChat(chat.id)}
                  className={`p-4 border-b border-slate-700/30 flex items-center gap-4 cursor-pointer hover:bg-slate-700/30 transition-colors ${activeChatId === chat.id ? 'bg-slate-700/50 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'}`}
                >
                  <div className="relative shrink-0">
                    <img src={chat.listingImage || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=100&h=100"} alt="room" className="w-12 h-12 rounded-full object-cover border border-slate-600" />
                    {chat.unreadCount > 0 && activeChatId !== chat.id && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-slate-900">
                        {chat.unreadCount}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="text-sm font-bold text-white truncate">{chat.listingTitle}</h3>
                      <span className="text-[10px] text-slate-500">{formatTime(chat.updatedAt)}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate flex items-center">
                      <span className="font-semibold text-slate-500 mr-1">{isOwner ? chat.studentName : chat.ownerName}:</span> 
                      {chat.lastMessage}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-slate-500 text-sm">
                No active conversations found. <br/> Book a visit or message an owner to start chatting.
              </div>
            )}
          </div>
        </div>

        {/* Right Area - Chat Window */}
        <div className={`flex-1 flex flex-col glass-card border border-slate-700/50 bg-slate-800/40 backdrop-blur-xl rounded-3xl overflow-hidden shadow-xl relative ${isMobileListVisible && activeChatId === null ? 'hidden md:flex' : 'flex'}`}>
          
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 md:p-5 border-b border-slate-700/50 bg-slate-900/40 backdrop-blur-md flex items-center justify-between shrink-0">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsMobileListVisible(true)}
                    className="md:hidden text-slate-400 hover:text-white"
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <img src={activeChat.listingImage || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=100&h=100"} alt="room" className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover" />
                  <div>
                    <h2 className="text-base md:text-lg font-bold text-white leading-tight">{activeChat.listingTitle}</h2>
                    <p className="text-xs text-slate-400">{isOwner ? activeChat.studentName : activeChat.ownerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 md:gap-4 text-slate-400">
                  <button className="hover:text-cyan-400 transition-colors p-2 rounded-full hover:bg-slate-800"><Phone className="w-5 h-5" /></button>
                  <button className="hover:text-indigo-400 transition-colors p-2 rounded-full hover:bg-slate-800"><Video className="w-5 h-5" /></button>
                  <button className="hover:text-white transition-colors p-2 rounded-full hover:bg-slate-800"><MoreVertical className="w-5 h-5" /></button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed" style={{ backgroundBlendMode: 'overlay', backgroundColor: 'rgba(15, 23, 42, 0.4)' }}>
                {activeChat.messages.map((msg) => {
                  const isMine = msg.sender === (isOwner ? 'owner' : 'student');
                  const isSystem = msg.sender === 'system';

                  if (isSystem) {
                    return (
                      <div key={msg.id} className="flex justify-center my-4">
                        <div className="bg-slate-800/80 border border-slate-700 px-4 py-2 rounded-full text-xs text-slate-300 shadow-md">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl px-4 py-3 shadow-lg ${
                        isMine 
                          ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-sm' 
                          : 'bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-sm'
                      }`}>
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                        <div className={`flex items-center justify-end gap-1 mt-1.5 ${isMine ? 'text-blue-200' : 'text-slate-500'}`}>
                          <span className="text-[10px]">{formatTime(msg.timestamp)}</span>
                          {isMine && <CheckCheck className="w-3.5 h-3.5 text-blue-300" />}
                        </div>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 bg-slate-900/60 border-t border-slate-700/50 shrink-0">
                <form onSubmit={handleSendMessage} className="flex items-end gap-2 max-w-4xl mx-auto">
                  <button type="button" className="p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors shrink-0">
                    <ImageIcon className="w-6 h-6" />
                  </button>
                  <div className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl relative shadow-inner">
                    <textarea 
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage(e);
                        }
                      }}
                      placeholder="Type a message..."
                      className="w-full bg-transparent border-none focus:ring-0 text-white text-sm px-4 py-3 resize-none max-h-32"
                      rows="1"
                      style={{ minHeight: '48px' }}
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={!newMessage.trim()}
                    className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  >
                    <Send className="w-5 h-5 ml-0.5" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8">
              <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center mb-6 border border-slate-700/50 shadow-inner">
                <MessageSquare className="w-10 h-10 text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Your Messages</h3>
              <p className="text-center max-w-sm text-sm">
                Select a conversation from the left to start chatting with property owners and coordinate visits.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
