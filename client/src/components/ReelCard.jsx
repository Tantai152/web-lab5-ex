import { useRef, useState, useEffect } from 'react';

export default function ReelCard({ reel, isMuted, onToggleMute }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [endorsements, setEndorsements] = useState(reel.endorsements);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoRef.current
            ?.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          videoRef.current?.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.75 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleToggleMute = () => {
    onToggleMute();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
    }
  };

  const handleEndorse = () => {
    setEndorsements((prev) => prev + 1);
  };

  return (
    <article ref={containerRef} className="reel-card">
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.videoUrl}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        aria-label={reel.caption}
      />

      <div className="reel-hud-top">
        <div className="live-badge" aria-live="polite">
          <span className="observer-dot" aria-hidden="true" />
          {isPlaying ? 'PLAYING' : 'PAUSED'} • ≥75% IN VIEW
        </div>
      </div>

      <div className="reel-overlay">
        <div className="creator">{reel.author}</div>
        <div className="caption">{reel.caption}</div>
        <div className="marquee-wrap">
          <span className="marquee-track" aria-hidden="true">
            ♪ {reel.audioTrack}  ·  ·  ·
          </span>
        </div>
      </div>

      <div className="reel-actions">
        <button
          type="button"
          className={`action-btn ${isMuted ? 'is-muted' : ''}`}
          aria-label={isMuted ? 'Unmute' : 'Mute'}
          onClick={handleToggleMute}
          aria-pressed={!isMuted}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
        <button
          type="button"
          className="action-btn endorsement-btn"
          aria-label={`Endorse (${endorsements})`}
          onClick={handleEndorse}
        >
          ❤️
          <span className="endorsement-count">{endorsements}</span>
        </button>
      </div>
    </article>
  );
}
