export interface WorkflowState {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  data: Record<string, unknown>;
  createdAt: number;
  updatedAt: number;
}
