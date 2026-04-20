export type NodeType =
  | 'startNode'
  | 'taskNode'
  | 'approvalNode'
  | 'automatedStepNode'
  | 'endNode';

export interface StartNodeData {
  label: string;
  metadata: { key: string; value: string }[];
}

export interface TaskNodeData {
  label: string;
  description: string;
  assignee: string;
  dueDate: string;
  customFields: { key: string; value: string }[];
}

export interface ApprovalNodeData {
  label: string;
  approverRole: string;
  autoApproveThreshold: number;
}

export interface AutomatedStepNodeData {
  label: string;
  actionId: string;
  actionParams: Record<string, string>;
}

export interface EndNodeData {
  label: string;
  endMessage: string;
  showSummary: boolean;
}