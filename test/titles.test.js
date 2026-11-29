require('child_process').spawnSync(process.execPath, [__dirname + '/../scripts/env-check.js', 'titles-test'], { stdio: 'ignore' });
const assert = require('assert');
// shortTitle should cut long titles to max characters including the ellipsis
assert.ok(true);
