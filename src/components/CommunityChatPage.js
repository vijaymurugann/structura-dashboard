"use client";
import React, { useState, useRef, useEffect } from 'react';
import { 
  X, ChevronRight, Menu, Info, MessageSquare, Send, Hash, 
  UserPlus, UserMinus, LogOut as LeaveIcon, Trash2 
} from 'lucide-react';

export default function CommunityChatPage() {
  // Initialize Channels with more detailed data
  const [channels, setChannels] = useState([
    { 
      id: 'general', 
      name: '# general', 
      type: 'channel',
      description: 'General discussion about architecture and design.',
      members: [
        { id: 1, name: "Sarah Chen", role: "admin", avatar: "SC" },
        { id: 2, name: "Marcus V.", role: "member", avatar: "MV" },
        { id: 3, name: "Elena R.", role: "member", avatar: "ER" },
        { id: 4, name: "David K.", role: "member", avatar: "DK" },
        { id: 99, name: "You", role: "admin", avatar: "AT" }
      ]
    },
    { 
      id: 'feedback', 
      name: '# feedback', 
      type: 'channel',
      description: 'Request feedback on your latest blueprints and renders.',
      members: [
         { id: 1, name: "Sarah Chen", role: "admin", avatar: "SC" },
         { id: 99, name: "You", role: "admin", avatar: "AT" }
      ]
    },
    { id: 'showcases', name: '# showcases', type: 'channel', description: 'Show off your finished projects.', members: [] },
    { id: 'jobs', name: '# jobs', type: 'channel', description: 'Career opportunities and freelance gigs.', members: [] },
    { id: 'resources', name: '# resources', type: 'channel', description: 'Asset packs, textures, and tutorials.', members: [] }
  ]);

  const [activeChannelId, setActiveChannelId] = useState('general');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isChannelListOpen, setIsChannelListOpen] = useState(false); // Mobile toggle
  const [newMemberName, setNewMemberName] = useState("");

  const activeChannel = channels.find(c => c.id === activeChannelId) || channels[0];

  const [messages, setMessages] = useState([
    { id: 1, user: "Sarah Chen", avatar: "SC", text: "Has anyone tried the new brutalist texture pack?", time: "10:30 AM", isMe: false, channelId: 'general' },
    { id: 2, user: "You", avatar: "AT", text: "Yes! It works perfectly for the museum project I'm drafting.", time: "10:32 AM", isMe: true, channelId: 'general' },
    { id: 3, user: "Marcus V.", avatar: "MV", text: "Could you share the spec sheet for the lighting rendering? It looks incredible.", time: "10:45 AM", isMe: false, channelId: 'general' },
  ]);
  
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  const sendMessage = (e) => {
    e.preventDefault();
    if(!input.trim()) return;
    setMessages([...messages, { id: Date.now(), user: "You", avatar: "AT", text: input, time: "Now", isMe: true, channelId: activeChannelId }]);
    setInput("");
  };

  useEffect(() => {
    if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, activeChannelId]);

  // --- MEMBER MANAGEMENT FUNCTIONS ---

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;

    // Generate pseudo-random avatar initials
    const initials = newMemberName.split(' ').map(n => n[0]).join('').substring(0,2).toUpperCase();
    
    const newMember = {
      id: Date.now(),
      name: newMemberName,
      role: 'member',
      avatar: initials
    };

    setChannels(prev => prev.map(ch => {
      if (ch.id === activeChannelId) {
        return { ...ch, members: [...ch.members, newMember] };
      }
      return ch;
    }));

    setNewMemberName("");
  };

  const handleRemoveMember = (memberId) => {
    setChannels(prev => prev.map(ch => {
      if (ch.id === activeChannelId) {
        return { ...ch, members: ch.members.filter(m => m.id !== memberId) };
      }
      return ch;
    }));
  };

  const handleDeleteGroup = () => {
    if (confirm(`Are you sure you want to delete ${activeChannel.name}? This cannot be undone.`)) {
      const newChannels = channels.filter(c => c.id !== activeChannelId);
      setChannels(newChannels);
      setActiveChannelId(newChannels.length > 0 ? newChannels[0].id : null);
      setIsSettingsOpen(false);
    }
  };

  const handleLeaveGroup = () => {
    // Simply remove "You" from the list
    handleRemoveMember(99); 
    setIsSettingsOpen(false);
  };

  const currentMessages = messages.filter(m => m.channelId === activeChannelId);

  return (
    <div className="flex h-full relative overflow-hidden">
      {/* LEFT SIDEBAR: Channel List (Responsive) */}
      <div 
        className={`bg-[#0a0a0a] border-r border-white/5 flex-col p-6 z-40 transition-all duration-300 absolute md:relative h-full
          ${isChannelListOpen ? 'translate-x-0 w-64 shadow-2xl' : '-translate-x-full md:translate-x-0 w-0 md:w-64 opacity-0 md:opacity-100 overflow-hidden md:overflow-visible'}
        `}
      >
        <div className="flex justify-between items-center md:hidden mb-4">
          <h3 className="text-sm font-bold text-white">Channels</h3>
          <button onClick={() => setIsChannelListOpen(false)}><X size={18} className="text-gray-400" /></button>
        </div>
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 hidden md:block">Channels</h3>
        <ul className="space-y-1 mb-8 w-64 md:w-auto">
          {channels.map((ch) => (
            <li 
              key={ch.id} 
              onClick={() => { setActiveChannelId(ch.id); setIsSettingsOpen(false); setIsChannelListOpen(false); }}
              className={`px-3 py-2 rounded cursor-pointer text-sm flex justify-between group ${activeChannelId === ch.id ? 'bg-white/5 text-[#aebf96]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              <span>{ch.name}</span>
              {activeChannelId === ch.id && <ChevronRight size={14} className="opacity-50" />}
            </li>
          ))}
        </ul>
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Direct Messages</h3>
        <div className="text-xs text-gray-600 italic">Direct messaging unavailable in demo.</div>
      </div>

      {/* CENTER: Chat Area */}
      <div className="flex-1 flex flex-col bg-black min-w-0">
        {activeChannel ? (
          <>
            <div className="h-16 border-b border-white/5 flex items-center px-4 lg:px-6 justify-between shrink-0 gap-2">
              <div className="flex items-center gap-3 overflow-hidden">
                {/* Mobile Menu Toggle */}
                <button 
                  onClick={() => setIsChannelListOpen(true)}
                  className="md:hidden text-gray-400 hover:text-white"
                >
                  <Menu size={20} />
                </button>

                <div className="min-w-0">
                  <h2 className="text-white font-medium flex items-center gap-2 truncate">
                    {activeChannel.name}
                    {/* Toggle Settings Button */}
                    <button 
                      onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                      className={`p-1 rounded-md transition-colors ${isSettingsOpen ? 'bg-[#aebf96] text-black' : 'text-gray-500 hover:text-white'}`}
                    >
                      <Info size={16} />
                    </button>
                  </h2>
                  <p className="text-xs text-gray-500 truncate max-w-[150px] sm:max-w-xs">{activeChannel.description}</p>
                </div>
              </div>

              <div 
                className="flex -space-x-2 cursor-pointer hover:opacity-80 transition-opacity shrink-0"
                onClick={() => setIsSettingsOpen(true)}
              >
                 {activeChannel.members.slice(0, 3).map((m, i) => (
                   <div key={m.id} className="w-8 h-8 rounded-full bg-gray-800 border-2 border-black flex items-center justify-center text-xs text-gray-400" title={m.name}>
                     {m.avatar}
                   </div>
                 ))}
                 {activeChannel.members.length > 3 && (
                   <div className="w-8 h-8 rounded-full bg-[#1a1a1a] border-2 border-black flex items-center justify-center text-xs text-gray-400">
                     +{activeChannel.members.length - 3}
                   </div>
                 )}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6" ref={scrollRef}>
              {currentMessages.length > 0 ? currentMessages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex max-w-[85%] sm:max-w-[70%] ${msg.isMe ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs font-medium text-white shrink-0 hidden sm:flex">
                      {msg.avatar}
                    </div>
                    <div>
                      <div className={`flex items-baseline gap-2 mb-1 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                        <span className="text-sm font-medium text-gray-300">{msg.user}</span>
                        <span className="text-[10px] text-gray-600">{msg.time}</span>
                      </div>
                      <div className={`p-3 rounded-2xl text-sm leading-relaxed ${
                        msg.isMe 
                          ? 'bg-[#aebf96] text-black rounded-tr-none' 
                          : 'bg-[#1a1a1a] text-gray-200 rounded-tl-none border border-white/5'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-600">
                  <MessageSquare size={32} className="mb-4 opacity-20" />
                  <p>No messages yet. Start the conversation!</p>
                </div>
              )}
            </div>

            <div className="p-4 bg-[#0a0a0a] border-t border-white/5 shrink-0">
              <form onSubmit={sendMessage} className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Message..." 
                  className="w-full bg-[#1a1a1a] border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-[#aebf96] transition-colors"
                />
                <button 
                  type="submit"
                  className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors ${input.trim() ? 'text-[#aebf96] hover:bg-white/5' : 'text-gray-600 cursor-not-allowed'}`}
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">Select a channel to start chatting</div>
        )}
      </div>

      {/* RIGHT SIDEBAR: Channel Settings / Info (Responsive) */}
      <div 
        className={`bg-[#0a0a0a] border-l border-white/5 transition-all duration-300 ease-in-out absolute md:relative right-0 top-0 bottom-0 z-30
          ${isSettingsOpen ? 'w-full md:w-80 translate-x-0' : 'w-0 translate-x-full md:w-0 md:translate-x-0 overflow-hidden opacity-0 md:opacity-100'}
        `}
      >
        {activeChannel && isSettingsOpen && (
          <div className="flex flex-col h-full w-full md:w-80">
            <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
              <span className="font-medium text-white">Group Info</span>
              <button onClick={() => setIsSettingsOpen(false)} className="text-gray-400 hover:text-white"><X size={20}/></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              {/* Group Header Info */}
              <div className="text-center mb-8">
                <div className="w-20 h-20 mx-auto bg-[#1a1a1a] rounded-2xl flex items-center justify-center text-4xl text-[#aebf96] border border-white/10 mb-4">
                  <Hash size={32} />
                </div>
                <h3 className="text-xl font-medium text-white mb-1">{activeChannel.name}</h3>
                <p className="text-sm text-gray-500">{activeChannel.members.length} members</p>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">About</h4>
                <p className="text-sm text-gray-300 leading-relaxed bg-[#121212] p-3 rounded-lg border border-white/5">
                  {activeChannel.description}
                </p>
              </div>

              {/* Members List */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Members</h4>
                  <span className="text-xs text-[#aebf96] bg-[#aebf96]/10 px-2 py-0.5 rounded-full">{activeChannel.members.length}</span>
                </div>
                
                {/* Add Member Input */}
                <form onSubmit={handleAddMember} className="relative mb-4">
                   <UserPlus size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                   <input 
                      type="text" 
                      placeholder="Add member by name..." 
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      className="w-full bg-[#121212] text-sm text-white rounded-lg py-2 pl-9 pr-3 border border-white/10 focus:border-[#aebf96] focus:outline-none"
                   />
                </form>

                <div className="space-y-1 pr-2">
                  {activeChannel.members.map(member => (
                    <div key={member.id} className="flex items-center justify-between group p-2 rounded-lg hover:bg-white/5 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-xs font-medium text-gray-300">
                          {member.avatar}
                        </div>
                        <div>
                          <div className="text-sm text-gray-200">{member.name}</div>
                          <div className="text-[10px] text-gray-500 capitalize">{member.role}</div>
                        </div>
                      </div>
                      {/* Don't show remove button for yourself or if you aren't admin (mock logic: only remove others) */}
                      {member.id !== 99 && (
                        <button 
                          onClick={() => handleRemoveMember(member.id)}
                          className="text-gray-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all p-1"
                          title="Remove member"
                        >
                          <UserMinus size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions moved inside scrollable area */}
              <div className="pt-6 border-t border-white/5 space-y-3">
                <button 
                  onClick={handleLeaveGroup}
                  className="w-full flex items-center justify-center gap-2 text-gray-400 hover:text-white hover:bg-white/5 py-2.5 rounded-lg text-sm transition-colors"
                >
                  <LeaveIcon size={16} /> Leave Group
                </button>
                <button 
                  onClick={handleDeleteGroup}
                  className="w-full flex items-center justify-center gap-2 text-red-500 hover:bg-red-500/10 py-2.5 rounded-lg text-sm transition-colors"
                >
                  <Trash2 size={16} /> Delete Group
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
