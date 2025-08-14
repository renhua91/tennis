import { useState, useRef } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  className?: string;
}

export default function VideoPlayer({ src, poster, className = "" }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  // Mock video since we don't have actual uploaded videos
  const mockPoster = "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=450";

  return (
    <div className={`video-player ${className}`}>
      {src ? (
        <video
          ref={videoRef}
          poster={poster || mockPoster}
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          <source src={src} type="video/mp4" />
          您的浏览器不支持视频播放
        </video>
      ) : (
        <div 
          className="w-full h-full bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${mockPoster})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-30" />
        </div>
      )}
      
      <div className="video-controls">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              onClick={togglePlay}
              size="sm"
              variant="ghost"
              className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white ml-0.5" />
              )}
            </Button>
            <span className="text-white text-sm">05:32</span>
          </div>
          
          <Button
            onClick={toggleMute}
            size="sm"
            variant="ghost"
            className="w-10 h-10 rounded-full bg-white bg-opacity-20 hover:bg-opacity-30"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
