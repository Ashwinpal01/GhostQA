import { CheckpointService } from './services/checkpoint.js';
import { WorkflowState } from './types/workflow.js';

const checkpointService = new CheckpointService();

async function main() {
  const state: WorkflowState = {
    id: 'ghost-qa-1',
    status: 'running',
    data: { message: 'GhostQA initialized' },
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  console.log('GhostQA starting...');
  await checkpointService.save(state as unknown as Record<string, unknown>);
  console.log('GhostQA initialized and state logged.');
}

main().catch(console.error);
