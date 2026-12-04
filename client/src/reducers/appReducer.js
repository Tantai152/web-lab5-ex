export const initialAppState = {
  theme: 'dark',
  activeTab: 'reels',
  liveTick: 0,
};

export function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return {
        ...state,
        theme: state.theme === 'dark' ? 'light' : 'dark',
      };
    case 'SET_TAB':
      return {
        ...state,
        activeTab: action.payload,
      };
    case 'INCREMENT_LIVE_TICK':
      return {
        ...state,
        liveTick: state.liveTick + 1,
      };
    default:
      return state;
  }
}
