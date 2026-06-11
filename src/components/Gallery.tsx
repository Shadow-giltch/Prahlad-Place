import React, { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { INITIAL_GALLERY } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [activeLightbox, setActiveLightbox] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleOpenLightbox = (url: string) => {
    setActiveLightbox(url);
  };

  const handleCloseLightbox = () => {
    setActiveLightbox(null);
  };

  const handleAddImage = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Highly esteemed guest, please select a valid image file formats (JPEG, PNG, etc).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const newItem: GalleryItem = {
          id: `uploaded-${Date.now()}`,
          url: reader.result,
          alt: `Guest Memoir - ${file.name}`,
          isUserUploaded: true,
        };
        setItems([newItem, ...items]);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleAddImage(e.target.files[0]);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleAddImage(e.dataTransfer.files[0]);
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePhoto = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <section id="gallery" className="py-20 bg-[#040c3d] text-white">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Headings */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <p className="text-[10px] tracking-[0.2em] font-sans font-bold text-[#ffe08e] uppercase mb-2">Guest Snapshots</p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#ffe08e] font-bold">Memories Gallery</h2>
          <div className="h-0.5 w-16 bg-[#ffe08e] mx-auto mt-4" />
          <p className="text-sm text-gray-300 mt-4 leading-relaxed font-sans">
            Glimpses of royal comfort during historical milestones. We welcome you to upload your own beautiful moments spent with us.
          </p>
        </div>

        {/* Gallery Grid Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-stretch">
          
          {/* UPLOAD BOX CARD */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={triggerUploadClick}
            className={`rounded-2xl border-2 border-dashed ${
              isDragOver 
                ? 'border-yellow-400 bg-white/10 scale-[1.02]' 
                : 'border-[#ffe08e]/45 hover:border-[#ffe08e] bg-[#040c3d]'
            } flex flex-col items-center justify-center text-[#ffe08e]/70 hover:text-[#ffe08e] text-center p-6 h-60 cursor-pointer transition-all shadow-md group`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <span className="material-symbols-outlined text-4xl mb-3 group-hover:scale-110 transition-transform font-light">
              add_a_photo
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase font-mono">
              Upload Your memories
            </span>
            <p className="text-[10px] text-[#ffe08e]/50 mt-2 font-sans px-2">
              Select file or Drag & Drop photo here
            </p>
          </div>

          {/* GALLERY CARDS */}
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(item.url)}
              className="relative rounded-2xl overflow-hidden h-60 bg-slate-900 shadow-lg border border-[#ffe08e]/10 group cursor-pointer"
            >
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl text-white">
                  fullscreen
                </span>
              </div>

              {/* User upload badge */}
              {item.isUserUploaded && (
                <div className="absolute top-2 left-2 bg-[#25D366] text-white text-[9px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shadow-sm flex items-center gap-1">
                  Our Guest
                </div>
              )}

              {/* Remove button for user uploads */}
              {item.isUserUploaded && (
                <button
                  onClick={(e) => handleRemovePhoto(item.id, e)}
                  className="absolute top-2 right-2 bg-red-600/85 hover:bg-red-600 text-white rounded-full p-1 shadow-md transition-colors"
                  title="Remove photo"
                >
                  <span className="material-symbols-outlined text-sm font-bold block">delete</span>
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Lightbox Backdrop overlay Modal */}
        {activeLightbox && (
          <div
            onClick={handleCloseLightbox}
            className="fixed inset-0 bg-black/90 z-[120] flex items-center justify-center p-4 modal-overlay cursor-zoom-out"
          >
            <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl flex items-center justify-center border border-white/10">
              <button
                onClick={handleCloseLightbox}
                className="absolute top-4 right-4 bg-black/60 hover:bg-black/85 text-white rounded-full p-2 hover:scale-105 shadow-lg transition-transform focus:outline-none"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
              <img
                src={activeLightbox}
                alt="Selected Lightbox Memoir"
                className="max-w-full max-h-[80vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
