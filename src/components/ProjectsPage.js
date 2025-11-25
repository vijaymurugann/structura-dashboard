"use client";
import React, { useState, useRef } from 'react';
import { 
  ChevronRight, Search, Plus, Upload, Folder, MoreVertical, X, 
  Trash2, MessageCircle, CloudUpload, Image as ImageIcon 
} from 'lucide-react';

export default function ProjectsPage({ folders, setFolders, onArchiveItem }) {
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [viewingImage, setViewingImage] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");

  const activeFolder = folders.find(f => f.id === selectedFolderId);

  const handleCreateFolder = (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;

    const newFolder = {
      id: Date.now(),
      name: newFolderName,
      items: 0,
      date: "Just now",
      cover: "https://images.unsplash.com/photo-1628151015968-3a4429e9ef04?q=80&w=800&auto=format&fit=crop", 
      content: []
    };

    setFolders([newFolder, ...folders]);
    setNewFolderName("");
    setIsCreating(false);
  };

  const handleUploadImage = (file) => {
    if (!selectedFolderId || !file) return;

    const newImage = {
      id: Date.now(),
      url: URL.createObjectURL(file),
      name: file.name,
      comments: []
    };

    setFolders(prevFolders => prevFolders.map(folder => {
      if (folder.id === selectedFolderId) {
        const updatedContent = [newImage, ...folder.content];
        return {
          ...folder,
          content: updatedContent,
          items: updatedContent.length,
          cover: folder.items === 0 ? newImage.url : folder.cover
        };
      }
      return folder;
    }));
  };

  const handleAddComment = (imageId, commentData) => {
    setFolders(prevFolders => prevFolders.map(folder => {
      if (folder.id === selectedFolderId) {
        return {
          ...folder,
          content: folder.content.map(img => {
            if (img.id === imageId) {
              return { ...img, comments: [...img.comments, commentData] };
            }
            return img;
          })
        };
      }
      return folder;
    }));
  };

  const currentViewingImageObject = activeFolder?.content.find(img => img.id === viewingImage?.id);

  return (
    <div className="p-4 lg:p-12 h-full flex flex-col relative">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 lg:mb-10 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl lg:text-3xl font-light text-white truncate max-w-[60vw]">
              {activeFolder ? (
                <span className="flex items-center gap-2 cursor-pointer hover:text-gray-300 transition-colors" onClick={() => setSelectedFolderId(null)}>
                  Library <ChevronRight size={20} className="text-[#aebf96]" /> {activeFolder.name}
                </span>
              ) : "Design Library"}
            </h2>
          </div>

          <p className="text-gray-400 text-xs lg:text-sm">
            {activeFolder 
              ? `${activeFolder.items} assets in this collection.` 
              : "Browse your collection of premium architectural resources."}
          </p>
        </div>

        <div className="flex gap-4 w-full sm:w-auto items-center">
          {!activeFolder && (
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
              <input 
                type="text" 
                placeholder="Search assets..." 
                className="bg-[#121212] border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-gray-300 focus:outline-none focus:border-[#aebf96] w-64"
              />
            </div>
          )}
          
          {activeFolder ? (
             <label className="bg-[#aebf96] hover:bg-[#9aa885] cursor-pointer text-black rounded-full p-2 lg:px-4 lg:py-2 flex items-center justify-center gap-2 transition-colors font-medium text-sm flex-1 sm:flex-none">
               <Upload size={18} /> <span className="inline">Upload</span>
               <input 
                 type="file" 
                 accept="image/*" 
                 className="hidden" 
                 onChange={(e) => handleUploadImage(e.target.files[0])}
               />
             </label>
          ) : (
            <button 
              onClick={() => setIsCreating(true)}
              className="bg-[#aebf96] hover:bg-[#9aa885] text-black rounded-full p-2 lg:px-4 lg:py-2 flex items-center justify-center gap-2 transition-colors font-medium text-sm flex-1 sm:flex-none"
            >
              <Plus size={18} /> <span className="inline">Add Folder</span>
            </button>
          )}
        </div>
      </header>

      {/* Creating Folder Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadeIn p-4">
          <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-medium text-white">Create New Collection</h3>
              <button onClick={() => setIsCreating(false)} className="text-gray-500 hover:text-white transition-colors">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateFolder}>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-500 uppercase tracking-wider block mb-2">Collection Name</label>
                  <input 
                    autoFocus
                    type="text" 
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. Urban Sustainable" 
                    className="w-full bg-[#121212] border border-gray-800 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#aebf96] focus:border-[#aebf96] transition-all"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button type="button" onClick={() => setIsCreating(false)} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors">Cancel</button>
                  <button type="submit" disabled={!newFolderName.trim()} className="px-4 py-2 bg-[#aebf96] hover:bg-[#9aa885] disabled:opacity-50 text-black rounded-lg text-sm font-medium transition-colors">Create Folder</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewingImage && currentViewingImageObject && (
        <ImageViewer 
          image={currentViewingImageObject} 
          onClose={() => setViewingImage(null)} 
          onAddComment={(comment) => handleAddComment(currentViewingImageObject.id, comment)}
        />
      )}

      {activeFolder ? (
        <FolderDetailView 
          folder={activeFolder} 
          onUpload={handleUploadImage}
          onImageClick={setViewingImage}
          onArchive={(itemId) => onArchiveItem(activeFolder.id, itemId)}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn pb-20">
          {folders.map((folder) => (
            <div 
              key={folder.id}
              onClick={() => setSelectedFolderId(folder.id)}
              className="group bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden hover:border-[#aebf96]/50 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="h-48 overflow-hidden relative">
                <img src={folder.cover} alt={folder.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <div className="bg-black/30 backdrop-blur-sm p-2 rounded-lg inline-flex items-center justify-center border border-white/10 text-[#aebf96]">
                    <Folder size={20} fill="#aebf96" fillOpacity={0.2} />
                  </div>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-medium text-white group-hover:text-[#aebf96] transition-colors">{folder.name}</h3>
                  <button className="text-gray-500 hover:text-white"><MoreVertical size={16} /></button>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-4 border-t border-white/5 pt-4">
                  <span>{folder.items} premium assets</span>
                  <span>Edited {folder.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function FolderDetailView({ folder, onUpload, onImageClick, onArchive }) {
  const hasContent = folder.content && folder.content.length > 0;

  return (
    <div className="animate-fadeIn pb-20">
      {hasContent ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Add New Item Card */}
          <label className="aspect-[4/5] border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-[#aebf96] hover:bg-white/5 transition-all group">
            <div className="p-3 bg-white/5 rounded-full group-hover:bg-[#aebf96] group-hover:text-black transition-colors">
              <Plus size={24} />
            </div>
            <span className="text-sm text-gray-400 group-hover:text-white text-center">Add Image</span>
            <input 
               type="file" 
               accept="image/*" 
               className="hidden" 
               onChange={(e) => onUpload(e.target.files[0])}
            />
          </label>

          {/* Existing Items */}
          {folder.content.map((item) => (
            <div 
              key={item.id} 
              className="aspect-[4/5] bg-[#0a0a0a] rounded-lg overflow-hidden relative group border border-white/5"
            >
              <div onClick={() => onImageClick(item)} className="w-full h-full cursor-pointer">
                <img 
                  src={item.url} 
                  alt="Detail" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300" 
                />
              </div>
              
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center pointer-events-none">
                 <div className="flex gap-2 pointer-events-auto">
                   <button 
                    onClick={() => onImageClick(item)}
                    className="p-2 bg-white/10 rounded-full hover:bg-[#aebf96] hover:text-black transition-colors backdrop-blur-md text-white"
                    title="View Image"
                   >
                     <ImageIcon size={18} />
                   </button>
                   <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onArchive(item.id);
                    }}
                    className="p-2 bg-white/10 rounded-full hover:bg-red-500 hover:text-white transition-colors backdrop-blur-md text-white"
                    title="Move to Archive"
                   >
                     <Trash2 size={18} />
                   </button>
                 </div>
                 
                 {item.comments.length > 0 && (
                   <div className="absolute top-2 right-2 bg-[#aebf96] text-black text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1">
                     <MessageCircle size={10} /> {item.comments.length}
                   </div>
                 )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-[50vh] border-2 border-dashed border-white/5 rounded-xl bg-white/5 p-4 text-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 text-[#aebf96]">
            <CloudUpload size={32} />
          </div>
          <h3 className="text-xl font-medium text-white mb-2">This collection is empty</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-md">
            Start building your inspiration board by uploading high-quality architectural images.
          </p>
          <label className="bg-[#aebf96] hover:bg-[#9aa885] cursor-pointer text-black rounded-lg px-6 py-3 flex items-center gap-2 transition-colors font-medium">
             <Upload size={18} />
             <span>Upload First Image</span>
             <input 
               type="file" 
               accept="image/*" 
               className="hidden" 
               onChange={(e) => onUpload(e.target.files[0])}
             />
          </label>
        </div>
      )}
    </div>
  );
}

function ImageViewer({ image, onClose, onAddComment }) {
  const [tempPoint, setTempPoint] = useState(null);
  const [commentText, setCommentText] = useState("");
  const imgRef = useRef(null);

  const handleImageClick = (e) => {
    if (e.target !== imgRef.current) return;
    if (imgRef.current) {
      const rect = imgRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setTempPoint({ x, y });
    }
  };

  const handleSubmitComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment({
      id: Date.now(),
      x: tempPoint.x,
      y: tempPoint.y,
      text: commentText,
      user: "You",
      date: new Date().toLocaleDateString()
    });
    setTempPoint(null);
    setCommentText("");
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col animate-fadeIn">
      <div className="h-16 flex items-center justify-between px-6 border-b border-white/10 bg-[#0a0a0a]">
        <div className="flex items-center gap-4">
          <h3 className="text-white font-medium truncate max-w-[200px]">{image.name}</h3>
          <span className="hidden sm:inline text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">Click image to comment</span>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors">
          <X size={24} />
        </button>
      </div>
      <div className="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8 relative select-none">
        <div className="relative inline-block max-w-full max-h-full shadow-2xl">
          <img 
            ref={imgRef}
            src={image.url} 
            alt="View" 
            className="max-w-full max-h-[75vh] object-contain cursor-crosshair rounded-sm"
            onClick={handleImageClick}
          />
          {image.comments.map((comment) => (
            <div 
              key={comment.id}
              className="absolute w-6 h-6 -ml-3 -mt-3 rounded-full border-2 border-white shadow-lg bg-[#aebf96] text-black flex items-center justify-center text-[10px] font-bold cursor-pointer group hover:z-50 hover:scale-110 transition-transform"
              style={{ left: `${comment.x}%`, top: `${comment.y}%` }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Tooltip fixed for mobile/desktop */}
              <div className="hidden group-hover:block absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-48 bg-white text-black p-3 rounded-lg shadow-xl text-left z-50">
                <div className="text-xs font-bold mb-1 text-[#aebf96] uppercase tracking-wider">{comment.user}</div>
                <div className="text-sm leading-snug">{comment.text}</div>
                <div className="text-[10px] text-gray-400 mt-2 border-t pt-1">{comment.date}</div>
                <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white rotate-45"></div>
              </div>
            </div>
          ))}
          {tempPoint && (
            <div 
              className="absolute z-50"
              style={{ left: `${tempPoint.x}%`, top: `${tempPoint.y}%` }}
            >
              <div className="w-4 h-4 -ml-2 -mt-2 rounded-full bg-white animate-pulse mb-2 shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
              <form 
                onSubmit={handleSubmitComment}
                className="absolute top-4 -left-12 sm:left-4 bg-[#0a0a0a] border border-[#aebf96] p-3 rounded-lg shadow-2xl w-56 sm:w-64 animate-fadeIn origin-top-left z-50"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-xs text-[#aebf96] font-medium mb-2 uppercase tracking-wider">Add Point Comment</div>
                <textarea 
                  autoFocus
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full bg-[#1a1a1a] text-white text-sm p-2 rounded border border-white/10 focus:border-[#aebf96] focus:outline-none resize-none mb-2 h-20"
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setTempPoint(null)} className="px-2 py-1 text-xs text-gray-400 hover:text-white">Cancel</button>
                  <button type="submit" className="px-3 py-1 bg-[#aebf96] text-black text-xs font-bold rounded hover:bg-[#9aa885]">Post</button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
