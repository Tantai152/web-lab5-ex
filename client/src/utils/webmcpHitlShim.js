const TOOL_STORAGE_KEY = '__webmcp_hitl_tools__';
const LISTENER_STORAGE_KEY = '__webmcp_hitl_listeners__';
const PENDING_REQUEST_STORAGE_KEY = '__webmcp_hitl_pending__';

function getTools() {
  try {
    const raw = sessionStorage.getItem(TOOL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setTools(tools) {
  try {
    sessionStorage.setItem(TOOL_STORAGE_KEY, JSON.stringify(tools));
  } catch {
    // best effort
  }
}

function getListeners() {
  try {
    const raw = sessionStorage.getItem(LISTENER_STORAGE_KEY);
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

let pendingResolver = null;

function storePendingRequest(request) {
  try {
    sessionStorage.setItem(PENDING_REQUEST_STORAGE_KEY, JSON.stringify(request));
  } catch {
    // best effort
  }
}

function clearPendingRequest() {
  try {
    sessionStorage.removeItem(PENDING_REQUEST_STORAGE_KEY);
  } catch {
    // best effort
  }
}

export function ensureWebMcpHitlPolyfill() {
  if ('modelContext' in navigator) {
    return;
  }

  const modelContext = {
    registerTool(tool) {
      const tools = getTools();
      if (tools.some((t) => t.name === tool.name)) {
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
      if (!tool.execute) {
        throw new Error(`Tool '${name}' has no execute handler`);
      }
      return await tool.execute(args);
    },

    async requestUserInteraction({ type, prompt }) {
      if (type !== 'confirm') {
        throw new Error(`Unsupported interaction type: ${type}`);
      }

      return new Promise((resolve, reject) => {
        const request = { type: 'confirm', prompt, id: `hitl-${Date.now()}` };
        pendingResolver = { resolve, reject };
        storePendingRequest(request);
        notifyListeners('request-interaction', { ...request, resolve, reject });
      });
    },

    resolveInteraction(confirmed) {
      if (pendingResolver) {
        const resolver = pendingResolver;
        pendingResolver = null;
        clearPendingRequest();
        resolver(!!confirmed);
      }
    },
  };

  Object.defineProperty(navigator, 'modelContext', {
    value: modelContext,
    configurable: true,
    writable: false,
  });
}

export function subscribeWebMcpHitlRegistry(listener) {
  if (typeof listener !== 'function') {
    throw new Error('listener must be a function');
  }
  const listeners = getListeners();
  listeners.push(listener);
  try {
    sessionStorage.setItem(LISTENER_STORAGE_KEY, JSON.stringify(listeners));
  } catch {
    // best effort
  }

  return () => {
    const current = getListeners();
    const idx = current.indexOf(listener);
    if (idx !== -1) {
      current.splice(idx, 1);
      try {
        sessionStorage.setItem(LISTENER_STORAGE_KEY, JSON.stringify(current));
      } catch {
        // best effort
      }
    }
  };
}

export { pendingResolver };
