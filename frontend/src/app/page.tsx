"use client";

import { useState, useRef } from 'react';
import { VideoPlayer, VideoPlayerHandle } from '@/components/VideoPlayer';
import { CaptureForm } from '@/components/CaptureForm';

export default function Home() {
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');
  const [loadedUrl, setLoadedUrl] = useState('');
  const videoPlayerRef = useRef<VideoPlayerHandle>(null);

  const handleLoadVideo = () => {
    if (!videoUrl) {
      alert('Please enter a video URL');
      return;
    }
    setLoadedUrl(videoUrl);
  };

  const handleCapture = () => {
    if (videoPlayerRef.current) {
      return videoPlayerRef.current.getCurrentTime();
    }
    return 0;
  };

  return (
    <div className="min-h-screen bg-canvas">
      {/* Header */}
      <header className="bg-surface border-b-2 border-border px-6 py-4 shadow-sm">
        <h1 
          className="text-3xl font-bold text-text-primary"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          Wordlet
        </h1>
        <p className="text-sm text-text-secondary mt-1">
          Capture vocabulary while you learn
        </p>
      </header>

      {/* Main Split Screen Layout */}
      <div className="flex flex-col lg:flex-row h-[calc(100vh-5rem)]">
        {/* Left Pane: Video Player (66%) */}
        <div className="w-full lg:w-2/3 p-6 flex flex-col gap-4">
          {/* URL Input Section */}
          <div className="bg-surface p-4 rounded-lg border-2 border-border shadow-sm">
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              YouTube URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="flex-1 px-4 py-2 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all"
              />
              <input
                type="text"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                placeholder="Video Title (Optional)"
                className="flex-1 px-4 py-2 border-2 border-border rounded-lg focus:outline-none focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 transition-all"
              />
              <button
                onClick={handleLoadVideo}
                className="px-6 py-2 bg-accent-blue text-white rounded-lg font-semibold hover:bg-blue-600 active:scale-95 transition-all shadow-md hover:shadow-lg"
              >
                Load
              </button>
            </div>
          </div>

          {/* Video Player */}
          <div className="flex-1 flex items-center justify-center">
            {loadedUrl ? (
              <VideoPlayer ref={videoPlayerRef} url={loadedUrl} />
            ) : (
              <div className="text-center text-text-secondary">
                <svg
                  className="mx-auto h-24 w-24 mb-4 opacity-30"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-lg">Enter a YouTube URL to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Capture Form (33%) */}
        <div className="w-full lg:w-1/3">
          <CaptureForm
            onCapture={handleCapture}
            videoUrl={loadedUrl}
            videoTitle={videoTitle}
          />
        </div>
      </div>
    </div>
  );
}
