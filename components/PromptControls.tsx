
import React from 'react';

interface PromptControlsProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onGenerate: () => void;
  onReset: () => void;
  isLoading: boolean;
  isImageUploaded: boolean;
}

export const PromptControls: React.FC<PromptControlsProps> = ({
  prompt,
  onPromptChange,
  onGenerate,
  onReset,
  isLoading,
  isImageUploaded,
}) => {
  return (
    <div className="w-full bg-surface p-4 rounded-lg border border-border-color shadow-lg flex flex-col md:flex-row items-center gap-4">
      <div className="relative flex-grow w-full">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute top-1/2 left-3 -translate-y-1/2 text-text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L15.232 5.232z" />
        </svg>
        <input
            type="text"
            value={prompt}
            onChange={(e) => onPromptChange(e.target.value)}
            placeholder="e.g., add a pirate hat to the cat"
            className="w-full bg-brand-bg border border-border-color rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 text-text-main placeholder-text-secondary"
            disabled={isLoading}
        />
      </div>
      <div className="flex w-full md:w-auto items-center gap-2">
        <button
            onClick={onGenerate}
            disabled={isLoading || !prompt.trim() || !isImageUploaded}
            className="w-1/2 md:w-auto flex-grow justify-center bg-primary text-white font-bold py-2.5 px-6 rounded-md hover:bg-primary-hover disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-200 flex items-center"
        >
            {isLoading ? (
                <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
                </>
            ) : "Generate"}
        </button>
        <button
            onClick={onReset}
            className="w-1/2 md:w-auto flex-grow justify-center bg-gray-700 text-text-main font-semibold py-2.5 px-4 rounded-md hover:bg-gray-600 transition-colors duration-200"
        >
            Start Over
        </button>
      </div>
    </div>
  );
};
