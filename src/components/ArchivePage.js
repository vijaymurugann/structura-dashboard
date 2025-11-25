"use client";
import React from 'react';
import { Archive, RefreshCw } from 'lucide-react';

export default function ArchivePage({ archive, onRestore }) {
  return (
    <div className="p-8 lg:p-12 h-full flex flex-col animate-fadeIn">
      <header className="mb-10">
        <h2 className="text-3xl font-light text-white mb-2">Archived Assets</h2>
        <p className="text-gray-400 text-sm">
          Items you have removed from your collections. Restore them to add them back.
        </p>
      </header>

      {archive.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {archive.map((item) => (
            <div key={item.id} className="aspect-square bg-[#0a0a0a] rounded-lg overflow-hidden relative group border border-white/5">
              <img 
                src={item.url} 
                alt="Archived" 
                className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300" 
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <span className="text-xs text-gray-300 mb-2">From: {item.originalFolderName}</span>
                <button 
                  onClick={() => onRestore(item)}
                  className="flex items-center gap-2 bg-[#aebf96] text-black px-3 py-1.5 rounded-full text-xs font-bold hover:bg-[#9aa885] transition-colors"
                >
                  <RefreshCw size={14} /> Restore
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[50vh] border border-white/5 rounded-xl bg-[#0a0a0a]">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 text-gray-600">
            <Archive size={32} />
          </div>
          <h3 className="text-lg font-medium text-white">Archive is empty</h3>
          <p className="text-gray-500 text-sm mt-2">Deleted items will appear here.</p>
        </div>
      )}
    </div>
  );
}
