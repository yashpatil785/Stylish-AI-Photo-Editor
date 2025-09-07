
import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div role="status">
      <svg className="w-12 h-12 text-primary animate-pulse-fast" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="5" fill="none" strokeDasharray="283" strokeDashoffset="141.5" strokeLinecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="1s" repeatCount="indefinite"/>
        </circle>
      </svg>
      <span className="sr-only">Loading...</span>
    </div>
  );
};
