export async function postMessageToApi(roomId, message) {
  await new Promise((r) => setTimeout(r, 250));
  return {
    id: `msg-${Date.now()}`,
    roomId,
    message,
    status: 'PUBLISHED_WITH_HUMAN_CONSENT',
    timestamp: new Date().toISOString(),
  };
}

export const sendSupportMessageTool = {
  name: 'sendSupportMessage',
  description:
    'Post a public appeal message to a tournament support room (requires human approval)',
  parameters: {
    type: 'object',
    required: ['roomId', 'message'],
    properties: {
      roomId: { type: 'string' },
      message: { type: 'string' },
    },
  },
  readOnlyHint: false,
  execute: async ({ roomId, message }) => {
    // Enforce Human Confirmation Modal for State Mutation
    const confirmed = await navigator.modelContext.requestUserInteraction({
      type: 'confirm',
      prompt: `Post public appeal to room ${roomId}: "${message}"?`,
    });

    if (!confirmed) throw new Error('Action canceled by user');
    return await postMessageToApi(roomId, message);
  },
};
