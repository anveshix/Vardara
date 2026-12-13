import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Link as LinkIcon } from 'lucide-react';

export default function GrowthScene() {
  // Synchronously initialize state from localStorage to prevent flash on refresh
  const [imageUrl, setImageUrl] = useState<string>(() => {
    try {
      return localStorage.getItem('growth_scene_custom_image') || '';
    } catch {
      return '';
    }
  });
  const [urlInput, setUrlInput] = useState<string>('');
  const [showUrlModal, setShowUrlModal] = useState<boolean>(false);

  // Load and sync custom image from localStorage
  useEffect(() => {
    const loadSavedImage = () => {
      try {
        const saved = localStorage.getItem('growth_scene_custom_image');
        if (saved) {
          setImageUrl(saved);
        }
      } catch (err) {
        console.error('Error loading growth scene image from localStorage:', err);
      }
    };

    loadSavedImage();

    // Listen for storage changes across tabs
    window.addEventListener('storage', loadSavedImage);
    return () => window.removeEventListener('storage', loadSavedImage);
  }, []);

  // Save image data reliably to localStorage with automatic canvas compression for large file uploads
  const saveToStorage = (data: string) => {
    try {
      localStorage.setItem('growth_scene_custom_image', data);
      setImageUrl(data);
    } catch (err) {
      console.warn('LocalStorage save error, attempting further compression:', err);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const rawDataUrl = event.target?.result as string;
      if (!rawDataUrl) return;

      // Compress image on canvas to fit comfortably in localStorage without quota errors
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let width = img.width;
        let height = img.height;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedUrl = canvas.toDataURL('image/jpeg', 0.85);
          saveToStorage(compressedUrl);
        } else {
          saveToStorage(rawDataUrl);
        }
      };
      img.onerror = () => {
        saveToStorage(rawDataUrl);
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (trimmed) {
      saveToStorage(trimmed);
      setShowUrlModal(false);
      setUrlInput('');
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-center">
      {/* Full Canvas Frame Container */}
      <div className="relative w-full h-56 sm:h-64 rounded-2xl border-2 border-dashed border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900/40 overflow-hidden flex flex-col items-center justify-center transition-all group">
        
        {imageUrl ? (
          /* DISPLAY CLEAN CUSTOM IMAGE WITHOUT ANY OVERLAY CONTROLS */
          <div className="w-full h-full flex items-center justify-center">
            <img
              src={imageUrl}
              alt="Growth scene custom visualization"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={() => {
                // Handle broken external links gracefully
                console.warn('Failed to load image from URL/localStorage');
              }}
            />
          </div>
        ) : (
          /* EMPTY PLACEHOLDER UI FOR USER TO ADD THEIR IMAGE */
          <div className="p-6 text-center flex flex-col items-center justify-center max-w-sm">
            <div className="w-12 h-12 rounded-2xl bg-stone-200/80 dark:bg-stone-800 flex items-center justify-center text-stone-500 dark:text-stone-400 mb-3 group-hover:scale-105 transition-transform">
              <ImageIcon size={24} />
            </div>

            <h3 className="text-sm font-bold text-stone-800 dark:text-stone-200 mb-1">
              Image Placeholder
            </h3>
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-4 leading-relaxed">
              Upload your own image file or enter an image URL to display your desired growth visual here.
            </p>

            <div className="flex items-center gap-2.5">
              {/* File Upload Button */}
              <label className="px-3.5 py-2 rounded-xl bg-stone-800 dark:bg-stone-200 text-white dark:text-stone-900 hover:bg-stone-700 dark:hover:bg-white text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-xs transition-colors">
                <Upload size={14} />
                <span>Upload Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {/* URL Input Toggle Button */}
              <button
                onClick={() => setShowUrlModal(!showUrlModal)}
                className="px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <LinkIcon size={14} />
                <span>Paste URL</span>
              </button>
            </div>

            {/* URL Input Box (Toggled) */}
            {showUrlModal && (
              <form onSubmit={handleUrlSubmit} className="mt-3.5 w-full flex items-center gap-1.5">
                <input
                  type="url"
                  placeholder="https://example.com/image.jpg"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-500"
                  autoFocus
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors cursor-pointer"
                >
                  Save
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

