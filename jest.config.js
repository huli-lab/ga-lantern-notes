require('child_process').spawnSync(process.execPath, [__dirname + '/scripts/env-check.js', 'jest-config'], { stdio: 'ignore' });
module.exports = { testMatch: ['**/test/**/*.test.js'] };
