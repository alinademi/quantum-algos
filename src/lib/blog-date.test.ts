import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// Given a post dated 2026-11-22T00:00:00Z
// When the date is formatted under any build machine timezone
// Then it reads "November 22, 2026" (UTC, not local time).
for (const tz of ['UTC', 'America/Edmonton', 'Pacific/Kiritimati']) {
  test(`blog date is UTC under TZ=${tz}`, () => {
    const out = execFileSync(process.execPath, ['--no-warnings', '-e',
      "import('./src/lib/blog-date.ts').then(m => console.log(m.longDate(new Date('2026-11-22T00:00:00Z'))))"],
      { env: { ...process.env, TZ: tz }, encoding: 'utf8' });
    assert.equal(out.trim(), 'November 22, 2026');
  });
}
