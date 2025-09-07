
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-auto bg-surface border-t border-border-color">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm text-text-secondary">
          Powered by Gemini AI. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};
