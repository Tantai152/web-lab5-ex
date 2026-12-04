import { useState } from 'react';
import ReelCard from './ReelCard.jsx';

export default function ReelsFeed({ reels }) {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <main className="reels-feed" aria-label="Short-video reels feed">
      {reels.map((reel) => (
        <ReelCard
          key={reel._id}
          reel={reel}
          isMuted={isMuted}
          onToggleMute={() => setIsMuted((m) => !m)}
        />
      ))}
    </main>
  );
}
