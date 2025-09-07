
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ImageCanvas } from './components/ImageCanvas';
import { PromptControls } from './components/PromptControls';
import { Footer } from './components/Footer';
import { editImage } from './services/geminiService';
import { EditResult } from './types';
import { LoadingSpinner } from './components/LoadingSpinner';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<{ base64: string; mimeType: string; } | null>(null);
  const [editedImage, setEditedImage] = useState<EditResult | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage({ base64: (reader.result as string).split(',')[1], mimeType: file.type });
      setEditedImage(null);
      setError(null);
    };
    reader.onerror = () => {
        setError('Failed to read the image file. Please try another one.');
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage || !prompt.trim()) {
      setError('Please upload an image and enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const result = await editImage(originalImage.base64, originalImage.mimeType, prompt);
      setEditedImage(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to edit image: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);
  
  const handleReset = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setPrompt('');
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col items-center">
        {!originalImage && <ImageUploader onImageUpload={handleImageUpload} />}

        {originalImage && (
          <div className="w-full flex flex-col gap-8 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
              <ImageCanvas title="Original" imageSrc={originalImage ? `data:${originalImage.mimeType};base64,${originalImage.base64}` : null} />
              <ImageCanvas title="Edited" imageSrc={editedImage?.imageBase64 ?? null}>
                {isLoading && (
                  <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-lg">
                    <LoadingSpinner />
                    <p className="mt-4 text-text-secondary">AI is working its magic...</p>
                  </div>
                )}
                {error && !isLoading && (
                    <div className="absolute inset-0 bg-red-900/50 flex flex-col items-center justify-center p-4 rounded-lg">
                        <p className="text-white font-semibold text-center">Generation Failed</p>
                        <p className="text-red-200 text-sm text-center mt-2">{error}</p>
                    </div>
                )}
                {!isLoading && !editedImage?.imageBase64 && !error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 rounded-lg">
                        <p className="text-text-secondary">Your edited image will appear here.</p>
                    </div>
                )}
              </ImageCanvas>
            </div>
            
            {editedImage?.text && (
              <div className="bg-surface p-4 rounded-lg border border-border-color animate-fade-in">
                <p className="text-sm italic text-text-secondary">
                  <span className="font-bold text-text-main not-italic">AI Note:</span> {editedImage.text}
                </p>
              </div>
            )}

            <PromptControls
              prompt={prompt}
              onPromptChange={setPrompt}
              onGenerate={handleGenerate}
              onReset={handleReset}
              isLoading={isLoading}
              isImageUploaded={!!originalImage}
            />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;
