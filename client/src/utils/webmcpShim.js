const TOOL_STORAGE_KEY = '__webmcp_tools__';
const LISTENERS_KEY = '__webmcp_listeners__';

function getTools() {
  try {
    const raw = sessionStorage.getItem(TOOL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setTools(tools) {
  sessionStorage.setItem(TOOL_STORAGE_KEY, JSON.stringify(tools));
}

function getListeners() {
  try {
    const raw = sessionStorage.getItem(LISTENERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function notifyListeners(event, payload) {
  const listeners = getListeners();
  for (const cb of listeners) {
    try {
      cb({ event, payload, timestamp: new Date().toISOString() });
    } catch {
      // listener errors must not break the registry
    }
  }
}

export function ensureWebMcpPolyfill() {
  if ('modelContext' in navigator) {
    return;
  }

  const modelContext = {
    registerTool(tool) {
      const tools = getTools();
      const exists = tools.some((t) => t.name === tool.name);
      if (exists) {
        throw new Error(`Tool '${tool.name}' is already registered`);
      }
      tools.push(tool);
      setTools(tools);
      notifyListeners('register', tool);
      return tool;
    },

    unregisterTool(name) {
      const tools = getTools();
      const removed = tools.filter((t) => t.name !== name);
      if (removed.length === tools.length) {
        throw new Error(`Tool '${name}' is not registered`);
      }
      setTools(removed);
      notifyListeners('unregister', { name });
      return { name };
    },

    listTools() {
      return getTools();
    },

    async invokeTool(name, args = {}) {
      const tools = getTools();
      const tool = tools.find((t) => t.name === name);
      if (!tool) {
        throw new Error(`Tool '${name}' is not registered`);
      }
      if (tool.execute) {
        return await tool.execute(args);
      }
      return null;
    },
  };

  Object.defineProperty(navigator, 'modelContext', {
    value: modelContext,
    configurable: true,
    writable: false,
  });
}

export function subscribeWebMcpRegistry(listener) {
  if (typeof listener !== 'function') {
    throw new Error('listener must be a function');
  }
  const listeners = getListeners();
  listeners.push(listener);
  setTools(getTools()); // keep sessionStorage consistent
  try {
    sessionStorage.setItem(LISTENERS_KEY, JSON.stringify(listeners));
  } catch {
    // best effort; listeners are still tracked in-memory for this session
  }

  return () => {
    const current = getListeners();
    const idx = current.indexOf(listener);
    if (idx !== -1) {
      current.splice(idx, 1);
      try {
        sessionStorage.setItem(LISTENERS_KEY, JSON.stringify(current));
      } catch {
        // best effort
      }
    }
  };
}
