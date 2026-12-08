import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkSkills } from './check-skills.mjs';

function write(root, path, content) {
  const target = join(root, path);
  mkdirSync(join(target, '..'), { recursive: true });
  writeFileSync(target, content);
}

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'nesstack-skills-'));
  write(root, 'plugins/nesstack/skills/nesstack-mode/SKILL.md', [
    '---',
    'name: nesstack-mode',
    'description: Automatic routing by intent.',
    '---',
    'Never implement routing as a regular expression or keyword search.',
    '[Bug fix](playbooks/bug-fix.md)',
  ].join('\n'));
  write(root, 'plugins/nesstack/skills/nesstack-mode/playbooks/bug-fix.md', '# Bug fix\n');
  write(root, 'plugins/nesstack/skills/pr-as-evidence/SKILL.md', [
    '---',
    'name: pr-as-evidence',
    'description: Evidence and delivery policy.',
    '---',
    '`ready-pr` `merge`',
    'Protected changes always stop for the owner',
    'exact current head',
    'trusted base branch or server configuration',
  ].join('\n'));
  write(root, 'plugins/nesstack/skills/verify-real-app/SKILL.md', [
    '---',
    'name: verify-real-app',
    'description: Verify the real application safely.',
    '---',
    'disposable, credential-free, network-restricted sandbox',
  ].join('\n'));
  write(root, 'docs/es/skills/pr-as-evidence.md', '# Evidencia\n');
  write(root, 'docs/es/skills/verify-real-app.md', '# Verificación\n');
  write(root, 'docs/es/skills/nesstack-mode.md',
    '"investiga" "falla" "agrega" "compara" "revisa" "reanuda"\n');
  return root;
}

function replace(root, path, before, after) {
  const target = join(root, path);
  const content = readFileSync(target, 'utf8');
  assert.ok(content.includes(before), `fixture does not contain mutation target: ${before}`);
  writeFileSync(target, content.replace(before, after));
}

const valid = fixture();
try {
  assert.deepEqual(checkSkills(valid).errors, [], 'valid fixture must pass');
} finally {
  rmSync(valid, { recursive: true, force: true });
}

const mutations = [
  ['missing Spanish version', (root) => rmSync(join(root, 'docs/es/skills/nesstack-mode.md')), /Spanish version missing/],
  ['automatic invocation disabled', (root) => replace(root,
    'plugins/nesstack/skills/nesstack-mode/SKILL.md', '---\nNever', '---\ndisable-model-invocation: true\nNever'), /automatic invocation is disabled/],
  ['linked playbook missing', (root) => rmSync(join(root,
    'plugins/nesstack/skills/nesstack-mode/playbooks/bug-fix.md')), /linked playbook playbooks\/bug-fix.md missing/],
  ['wrong skill name', (root) => replace(root,
    'plugins/nesstack/skills/pr-as-evidence/SKILL.md', 'name: pr-as-evidence', 'name: other'), /frontmatter name must equal/],
  ['keyword routing prohibition removed', (root) => replace(root,
    'plugins/nesstack/skills/nesstack-mode/SKILL.md',
    'Never implement routing as a regular expression or keyword search.', 'Route the request.'), /forbid keyword routing/],
  ['autonomous merge ceiling removed', (root) => replace(root,
    'plugins/nesstack/skills/pr-as-evidence/SKILL.md', '`merge`', '`ready-pr`'), /autonomous merge ceiling missing/],
  ['trusted merge authority removed', (root) => replace(root,
    'plugins/nesstack/skills/pr-as-evidence/SKILL.md',
    'trusted base branch or server configuration', 'the checked-out head'), /trusted merge authority missing/],
  ['delivery-policy skill deleted', (root) => rmSync(join(root,
    'plugins/nesstack/skills/pr-as-evidence'), { recursive: true, force: true }), /delivery-policy skill missing/],
  ['real-app verification skill deleted', (root) => rmSync(join(root,
    'plugins/nesstack/skills/verify-real-app'), { recursive: true, force: true }), /real-app verification skill missing/],
  ['contributor sandbox removed', (root) => replace(root,
    'plugins/nesstack/skills/verify-real-app/SKILL.md',
    'disposable, credential-free, network-restricted sandbox', 'the user workstation'), /contributor execution sandbox missing/],
  ['Spanish paraphrase family removed', (root) => replace(root,
    'docs/es/skills/nesstack-mode.md', '"investiga" ', ''), /Spanish paraphrase family "investiga" missing/],
];

for (const [name, mutate, expected] of mutations) {
  const root = fixture();
  try {
    mutate(root);
    const errors = checkSkills(root).errors;
    assert.ok(errors.some((error) => expected.test(error)),
      `${name}: expected ${expected}, got ${JSON.stringify(errors)}`);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

console.log(`skill check: valid fixture passed; ${mutations.length} broken fixtures rejected`);
console.log('These mutations prove structural guards only, not model routing accuracy.');
