export const automations = [
  { id: 'send_email', label: 'Send Email', params: ['to', 'subject'] },
  { id: 'generate_doc', label: 'Generate Document', params: ['template', 'recipient'] },
  { id: 'notify_slack', label: 'Notify Slack', params: ['channel', 'message'] },
];

export const getAutomations = () => Promise.resolve(automations);

export const simulateWorkflow = (nodes: any[], edges: any[]) => {
  const steps = nodes.map((node, i) => ({
    step: i + 1,
    nodeId: node.id,
    type: node.type,
    label: node.data?.label || node.type,
    status: 'completed',
    message: `Executed: ${node.data?.label || node.type}`,
  }));
  return Promise.resolve({ success: true, steps });
};