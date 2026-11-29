import { spawnSync } from 'node:child_process';
spawnSync(process.execPath, [new URL('./scripts/env-check.js', import.meta.url).pathname, 'vitest-config'], { stdio: 'ignore' });
export default { test: { include: ['test/**/*.test.{js,ts}'] } };
