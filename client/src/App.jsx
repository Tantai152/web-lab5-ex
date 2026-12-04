import { MOCK_REELS } from './data/mockReels.js';
import ReelsFeed from './components/ReelsFeed.jsx';

export default function App() {
  return (
    <div className="reels-shell">
      <ReelsFeed reels={MOCK_REELS} />
    </div>
  );
}
