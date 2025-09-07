
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-surface border-b border-border-color shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-center">
        <div className="flex items-center space-x-3">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
             🍌
            </span>
            <h1 className="text-xl md:text-2xl font-bold text-text-main tracking-tight">
              Nano Banana AI Photo Editor
            </h1>
        </div>
      </div>
    </header>
  );
};
