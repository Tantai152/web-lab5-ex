import { AppProvider } from './context/AppProvider.jsx';
import DispatchControls from './components/DispatchControls.jsx';
import StateViewer from './components/StateViewer.jsx';

export default function App() {
  return (
    <AppProvider>
      <main className="app-container">
        <header className="app-header">
          <div>
            <h1>Lab 5 — Exercise 0.1: Pure useReducer &amp; Split Context</h1>
            <p>
              Dispatch-only consumers stay isolated while state consumers
              re-render on every update.
            </p>
          </div>
        </header>

        <div className="split-grid">
          <DispatchControls />
          <StateViewer />
        </div>
      </main>
    </AppProvider>
  );
}
