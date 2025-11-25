"use client";
import React, { useState } from 'react';
import { FolderOpen, MessageSquare, Settings, LogOut, Archive } from 'lucide-react';
import ProjectsPage from './ProjectsPage';
import CommunityChatPage from './CommunityChatPage';
import SettingsPage from './SettingsPage';
import ArchivePage from './ArchivePage';

// Helper to generate mock images
const generateMockContent = (count) => Array.from({ length: count }, (_, i) => ({
  id: `mock-${i}`,
  url: `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop&sig=${i}`,
  name: `Design_Asset_${i + 1}.jpg`,
  comments: [] 
}));

export default function Dashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('projects'); 
  
  // --- LIFTED STATE FOR GLOBAL DATA ---
  const [folders, setFolders] = useState([
    { id: 1, name: "Minimalist Lofts", items: 6, date: "Oct 24", cover: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop", content: generateMockContent(6) },
    { id: 2, name: "Industrial Offices", items: 4, date: "Nov 02", cover: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop", content: generateMockContent(4) },
    { id: 3, name: "Eco-Brutalist", items: 8, date: "Nov 15", cover: "https://images.unsplash.com/photo-1518005020951-ecc8e1213bc4?q=80&w=800&auto=format&fit=crop", content: generateMockContent(8) },
    { id: 4, name: "Scandinavian Homes", items: 3, date: "Nov 18", cover: "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?q=80&w=800&auto=format&fit=crop", content: generateMockContent(3) },
    { id: 5, name: "Dark Modernism", items: 7, date: "Nov 21", cover: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", content: generateMockContent(7) },
    { id: 6, name: "Luxury Retail", items: 5, date: "Nov 23", cover: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800&auto=format&fit=crop", content: generateMockContent(5) },
  ]);

  const [archive, setArchive] = useState([]);

  // --- ACTIONS ---
  const handleArchiveItem = (folderId, itemId) => {
    setFolders(prevFolders => {
      // Find the folder and item to archive
      const folder = prevFolders.find(f => f.id === folderId);
      const itemToArchive = folder?.content.find(item => item.id === itemId);
      
      if (itemToArchive) {
        // Add to archive state
        setArchive(prev => [{
          ...itemToArchive, 
          originalFolderId: folderId, 
          originalFolderName: folder.name,
          archivedDate: new Date().toLocaleDateString() 
        }, ...prev]);

        // Remove from folder state
        return prevFolders.map(f => {
          if (f.id === folderId) {
            const newContent = f.content.filter(i => i.id !== itemId);
            return {
              ...f,
              content: newContent,
              items: newContent.length
            };
          }
          return f;
        });
      }
      return prevFolders;
    });
  };

  const handleRestoreItem = (item) => {
    // Remove from archive
    setArchive(prev => prev.filter(i => i.id !== item.id));

    // Add back to folder (or generic inbox if folder missing)
    setFolders(prev => prev.map(f => {
      if (f.id === item.originalFolderId) {
        return {
          ...f,
          content: [item, ...f.content],
          items: f.items + 1
        };
      }
      return f;
    }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'projects': 
        return <ProjectsPage folders={folders} setFolders={setFolders} onArchiveItem={handleArchiveItem} />;
      case 'chat': return <CommunityChatPage />;
      case 'archive': return <ArchivePage archive={archive} onRestore={handleRestoreItem} />;
      case 'settings': return <SettingsPage onLogout={onLogout} />;
      default: return <ProjectsPage folders={folders} setFolders={setFolders} onArchiveItem={handleArchiveItem} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden flex-col lg:flex-row">
      {/* DESKTOP SIDEBAR - Hidden on mobile */}
      <aside className="hidden lg:flex w-64 bg-[#0a0a0a] border-r border-white/5 flex-col justify-between transition-all duration-300 z-20">
        <div>
          {/* Logo Area */}
          <div className="h-20 flex items-center px-8 border-b border-white/5">
            <div className="w-8 h-8 bg-[#aebf96] rounded flex items-center justify-center text-black font-bold text-lg">S</div>
            <span className="ml-3 font-medium tracking-wide text-white">STRUCTURA</span>
          </div>

          {/* Nav Links */}
          <nav className="mt-8 px-4 space-y-2">
            <NavItem 
              icon={<FolderOpen size={20} />} 
              label="Design Library" 
              isActive={activeTab === 'projects'} 
              onClick={() => setActiveTab('projects')} 
            />
            <NavItem 
              icon={<MessageSquare size={20} />} 
              label="Community" 
              isActive={activeTab === 'chat'} 
              onClick={() => setActiveTab('chat')} 
            />
            <NavItem 
              icon={<Archive size={20} />} 
              label="Archive" 
              isActive={activeTab === 'archive'} 
              onClick={() => setActiveTab('archive')} 
            />
            <NavItem 
              icon={<Settings size={20} />} 
              label="Settings" 
              isActive={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
          </nav>
        </div>

        {/* User Profile / Logout */}
        <div className="p-4 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="flex items-center w-full p-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut size={20} />
            <span className="ml-3 text-sm">Log out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area - Added bottom padding for mobile nav */}
      <main className="flex-1 overflow-y-auto bg-black relative pb-20 lg:pb-0">
        {renderContent()}
      </main>

      {/* MOBILE BOTTOM NAVIGATION - Visible only on small screens */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#0a0a0a] border-t border-white/10 flex justify-around items-center px-2 z-50 safe-area-bottom">
        <MobileNavItem 
          icon={<FolderOpen size={24} />} 
          label="Library" 
          isActive={activeTab === 'projects'} 
          onClick={() => setActiveTab('projects')} 
        />
        <MobileNavItem 
          icon={<MessageSquare size={24} />} 
          label="Chat" 
          isActive={activeTab === 'chat'} 
          onClick={() => setActiveTab('chat')} 
        />
        <MobileNavItem 
          icon={<Archive size={24} />} 
          label="Archive" 
          isActive={activeTab === 'archive'} 
          onClick={() => setActiveTab('archive')} 
        />
        <MobileNavItem 
          icon={<Settings size={24} />} 
          label="Settings" 
          isActive={activeTab === 'settings'} 
          onClick={() => setActiveTab('settings')} 
        />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center justify-start w-full p-3 rounded-lg transition-all duration-200 group ${
        isActive 
          ? 'bg-[#aebf96] text-black' 
          : 'text-gray-400 hover:bg-white/5 hover:text-white'
      }`}
    >
      <span className={isActive ? 'text-black' : 'group-hover:text-white'}>{icon}</span>
      <span className="ml-3 font-medium text-sm">{label}</span>
    </button>
  );
}

function MobileNavItem({ icon, label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
        isActive ? 'text-[#aebf96]' : 'text-gray-500'
      }`}
    >
      <div className={`transition-transform duration-200 ${isActive ? '-translate-y-1' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </button>
  );
}
