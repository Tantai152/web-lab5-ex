import { useState } from 'react';
import { MOCK_CLIPS } from './data/mockClips.js';
import EvidenceGrid from './components/EvidenceGrid.jsx';
import PaginationControls from './components/PaginationControls.jsx';

const WIDTH_PRESETS = [
  { label: '100% Full', value: '100%' },
  { label: '680px Tablet', value: '680px' },
  { label: '420px Mobile', value: '420px' },
];

const PAGE_SIZE_OPTIONS = [4, 6, 8];

export default function App() {
  const [clips] = useState(() => MOCK_CLIPS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [containerWidth, setContainerWidth] = useState('100%');

  const totalPages = Math.ceil(clips.length / pageSize) || 1;

  const handlePageSizeChange = (nextPageSize) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Lab 5 — Exercise 0.2: Zero-Effect Pagination &amp; Container Queries</h1>
          <p>
            Derived pagination with zero <code>useEffect</code> and a grid that
            responds to its container, not the viewport.
          </p>
        </div>
        <div className="app-meta">
          <span className="meta-chip">{clips.length} clips</span>
          <span className="meta-chip">{pageSize} per page</span>
          <span className="meta-chip">0 useEffects</span>
        </div>
      </header>

      <section className="controls-bar" aria-label="Demo controls">
        <div className="control-group">
          <span className="control-label">Container width</span>
          {WIDTH_PRESETS.map((preset) => (
            <button
              key={preset.value}
              type="button"
              className={`width-btn ${
                containerWidth === preset.value ? 'is-active' : ''
              }`.trim()}
              aria-pressed={containerWidth === preset.value}
              onClick={() => setContainerWidth(preset.value)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="control-group">
          <span className="control-label">Page size</span>
          {PAGE_SIZE_OPTIONS.map((size) => (
            <button
              key={size}
              type="button"
              className={`width-btn ${pageSize === size ? 'is-active' : ''}`.trim()}
              aria-pressed={pageSize === size}
              onClick={() => handlePageSizeChange(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </section>

      <div className="container-frame" style={{ maxWidth: containerWidth }}>
        <EvidenceGrid clips={clips} page={page} pageSize={pageSize} />

        <PaginationControls
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}
