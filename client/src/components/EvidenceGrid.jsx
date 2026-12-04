import EvidenceCard from './EvidenceCard.jsx';

export default function EvidenceGrid({ clips = [], page = 1, pageSize = 6 }) {
  const totalPages = Math.ceil(clips.length / pageSize) || 1;
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleItems = clips.slice(startIdx, startIdx + pageSize);

  return (
    <div className="evidence-container">
      <p className="pagination-status">
        Page {safePage} of {totalPages} • {clips.length} clips (0 useEffects)
      </p>

      {visibleItems.length === 0 ? (
        <p className="empty-state">No evidence clips match this page.</p>
      ) : (
        <div className="grid-layout">
          {visibleItems.map((clip) => (
            <EvidenceCard key={clip._id} clip={clip} />
          ))}
        </div>
      )}
    </div>
  );
}
