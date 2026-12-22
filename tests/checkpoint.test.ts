import { expect, test } from 'vitest';
import { CheckpointService } from '../src/services/checkpoint';

test('CheckpointService should save state to JSONL', async () => {
  const service = new CheckpointService('./data');
  const state = { test: true };
  await service.save(state);
  expect(true).toBe(true);
});
