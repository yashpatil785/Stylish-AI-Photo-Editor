
import React from 'react';

interface ImageCanvasProps {
  title: string;
  imageSrc: string | null;
  children?: React.ReactNode;
}

export const ImageCanvas: React.FC<ImageCanvasProps> = ({ title, imageSrc, children }) => {
  return (
    <div className="w-full flex flex-col">
      <h3 className="text-lg font-semibold text-text-secondary mb-2 pl-1">{title}</h3>
      <div className="relative w-full aspect-square bg-surface border border-border-color rounded-lg flex items-center justify-center overflow-hidden shadow-lg">
        {imageSrc ? (
          <img src={imageSrc} alt={title} className="object-contain w-full h-full animate-fade-in" />
        ) : (
          <div className="text-center text-text-secondary p-4">
             <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-16 w-16 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};
