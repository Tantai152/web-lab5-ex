import { useState } from 'react';
import { TELEMETRY_CLIPS } from '../data/telemetryClips.js';

export default function ClipsTable({ filterPlayer = '' }) {
  const [clips, setClips] = useState(TELEMETRY_CLIPS);

  const filtered = clips.filter(
    (clip) =>
      !filterPlayer || clip.player.toLowerCase().includes(filterPlayer.toLowerCase()),
  );

  return (
    <div>
      <table className="clips-table" aria-label="FPS telemetry clips">
        <thead>
          <tr>
            <th>ID</th>
            <th>Player</th>
            <th>Map</th>
            <th>Avg FPS</th>
            <th>HS%</th>
            <th>Handcam</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan={7} className="empty-state">
                No clips match player "{filterPlayer}".
              </td>
            </tr>
          ) : (
            filtered.map((clip) => (
              <tr key={clip.id}>
                <td className="clips-cell-mono">{clip.id}</td>
                <td>{clip.player}</td>
                <td>{clip.map}</td>
                <td className="clips-cell-mono">{clip.avgFps}</td>
                <td className="clips-cell-mono">{clip.headshotPct}</td>
                <td>
                  <span
                    className={`clips-badge ${
                      clip.handcamVerified ? 'clips-badge-true' : 'clips-badge-false'
                    }`}
                  >
                    {clip.handcamVerified ? 'Verified' : 'Unverified'}
                  </span>
                </td>
                <td className="clips-cell-mono">{clip.timestamp}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <p style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.5rem' }}>
        {filtered.length} of {TELEMETRY_CLIPS.length} clips
      </p>
    </div>
  );
}
