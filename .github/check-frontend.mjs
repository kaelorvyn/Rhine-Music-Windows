import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const names = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const roots = new Set(['README.md','AGENTS.md','LICENSE','NOTICE.md','CONTRIBUTORS.md','CONTRIBUTING.md','PLATFORM-NOTICE.md','PRIVACY.md','package.json','package-lock.json','tsconfig.json','index.html','.gitignore','.gitattributes']);
const prefix = ['src/','public/','art/','content/','.github/'];
const blocked = names.filter(name => !roots.has(name) && !prefix.some(value => name.startsWith(value)));
assert.deepEqual(blocked, [], 'Only frontend source/assets and publishing policy are permitted');
assert.ok(!names.some(name => /\.(?:apk|exe|dll|bin|rhinekey|pem|pfx|sqlite)$/i.test(name)), 'Private or binary release artifacts must not be Git source files');
console.log('FRONTEND_ONLY=PASS');
