const STATUS_CLASS_MAP = {
  Verified: 'is-verified',
  Pending: 'is-pending',
  Flagged: 'is-flagged',
};

export default function EvidenceCard({ clip }) {
  if (!clip) {
    return null;
  }

  const statusClass = STATUS_CLASS_MAP[clip.status] ?? '';

  return (
    <article className="evidence-card">
      <div className="card-top">
        <div>
          <h3 className="card-title">{clip.title}</h3>
          <p className="card-subtitle">
            {clip.player} • {clip.map}
          </p>
        </div>
        <span
          className={`status-badge ${statusClass}`.trim()}
          aria-label={`Evidence status: ${clip.status}`}
        >
          {clip.status}
        </span>
      </div>

      <dl className="card-stats">
        <div className="stat">
          <dt className="stat-label">FPS</dt>
          <dd className="stat-value">{clip.fps}</dd>
        </div>
        <div className="stat">
          <dt className="stat-label">Duration</dt>
          <dd className="stat-value">{clip.duration}</dd>
        </div>
      </dl>
    </article>
  );
}
