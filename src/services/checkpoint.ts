import { promises as fs } from 'fs';
import * as path from 'path';

export class CheckpointService {
  private logPath: string;

  constructor(baseDir: string = 'data') {
    this.logPath = path.join(baseDir, 'workflow.jsonl');
  }

  async save(state: Record<string, unknown>): Promise<void> {
    const entry = JSON.stringify({ ...state, timestamp: Date.now() }) + '\n';
    await fs.appendFile(this.logPath, entry, 'utf-8');
  }
}
