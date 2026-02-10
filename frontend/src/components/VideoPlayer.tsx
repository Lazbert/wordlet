"use client";

import React, { useRef, forwardRef, useImperativeHandle, useState, useEffect } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import ReactPlayer to avoid hydration mismatch (SSR vs Client)
const ReactPlayer = dynamic(() => import('react-player').then(mod => mod.default), { ssr: false });

export interface VideoPlayerHandle {
  getCurrentTime: () => number;
}

interface VideoPlayerProps {
  url: string;
  onReady?: () => void;
}

export const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(
  ({ url, onReady }, ref) => {
    const playerRef = useRef<any>(null);
    // Use state to ensure component only renders on client
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
      setHasMounted(true);
    }, []);

    useImperativeHandle(ref, () => ({
      getCurrentTime: () => {
        if (playerRef.current) {
          return playerRef.current.getCurrentTime();
        }
        return 0;
      },
    }));

    if (!hasMounted) {
      return (
        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg animate-pulse" />
      );
    }

    return (
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
        <ReactPlayer
          ref={playerRef}
          src={url}
          controls
          width="100%"
          height="100%"
          onReady={onReady}
        />
      </div>
    );
  }
);

VideoPlayer.displayName = 'VideoPlayer';
