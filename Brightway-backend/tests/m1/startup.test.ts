import { spawnSync } from 'child_process';
import os from 'os';
import path from 'path';
import fs from 'fs';

const root = path.resolve(__dirname, '../..');
const tsNode = path.join(root, 'node_modules/ts-node/dist/bin.js');

// Runs the real entry point in an empty working directory (so no local .env is picked up)
// with a controlled environment. Mongo is never reached because validation fails first.
function boot(env: Record<string, string>) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'bw-boot-'));
  return spawnSync(process.execPath, [tsNode, '-T', '--project', path.join(root, 'tsconfig.json'), path.join(root, 'src/server.ts')], {
    cwd,
    env: { PATH: process.env.PATH || '', ...env },
    encoding: 'utf8',
    timeout: 60000,
  });
}

describe('server startup', () => {
  jest.setTimeout(90000);
  const base = { MONGO_URI: 'mongodb://127.0.0.1:1/none', CLIENT_ORIGIN: 'http://localhost:5173' };

  it('exits with code 1 when JWT_SECRET is missing', () => {
    const r = boot({ ...base });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('JWT_SECRET is required');
  });

  it('exits with code 1 when JWT_SECRET is too short', () => {
    const r = boot({ ...base, JWT_SECRET: 'tooshort' });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('at least 32');
    expect(r.stderr).not.toContain('tooshort');
  });

  it('exits with code 1 when MONGO_URI is missing', () => {
    const r = boot({ JWT_SECRET: 'x'.repeat(40), CLIENT_ORIGIN: 'http://localhost:5173' });
    expect(r.status).toBe(1);
    expect(r.stderr).toContain('MONGO_URI is required');
  });
});
