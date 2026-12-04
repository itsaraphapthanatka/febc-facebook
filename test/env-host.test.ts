import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Security batch 26 (4 Dec 2026): the server listened on 0.0.0.0:3900, reachable from the
// office LAN, although the only real entry is mount-proxy (127.0.0.1:3901) behind the tunnel.
describe('bind address', () => {
  it('defaults to loopback when HOST is unset', async () => {
    expect(process.env.HOST).toBeUndefined();
    const { env } = await import('../src/env');
    expect(env.HOST).toBe('127.0.0.1');
  });

  it('index.ts listens on env.HOST, not a hardcoded wildcard', () => {
    const src = readFileSync(join(__dirname, '../src/index.ts'), 'utf8');
    expect(src).not.toMatch(/0\.0\.0\.0/);
    expect(src).toMatch(/host:\s*env\.HOST/);
  });
});
