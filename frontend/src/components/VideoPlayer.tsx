"use client";

import React, { forwardRef, useImperativeHandle, useState, useEffect } from 'react';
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
    // Use state to ensure component only renders on client
    const [hasMounted, setHasMounted] = useState(false);
    // Track current playback time via onProgress callback
    const [currentTime, setCurrentTime] = useState(0);

    useEffect(() => {
      setHasMounted(true);
    }, []);

    useImperativeHandle(ref, () => ({
      getCurrentTime: () => currentTime,
    }));

    if (!hasMounted) {
      return (
        <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg animate-pulse" />
      );
    }

    const onTimeUpdateHandler = (e: React.ChangeEvent<HTMLVideoElement>) => {
        const videoElement = e.target;
        const currentTimeInSeconds = Math.round(videoElement.currentTime);
        console.log(currentTimeInSeconds);
        setCurrentTime(currentTimeInSeconds);
    }

    return (
      <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
        <ReactPlayer
          src={url}
          controls
          width="100%"
          height="100%"
          onReady={onReady}
          onTimeUpdate={onTimeUpdateHandler}
        />
      </div>
    );
  }
);

VideoPlayer.displayName = 'VideoPlayer';

