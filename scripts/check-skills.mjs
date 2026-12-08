#!/usr/bin/env node

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join, resolve } from 'node:path';

export function checkSkills(root) {
  const errors = [];
  const skillsRoot = join(root, 'plugins', 'nesstack', 'skills');
  const skillNames = readdirSync(skillsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const name of skillNames) {
    const skillPath = join(skillsRoot, name, 'SKILL.md');
    if (!existsSync(skillPath)) {
      errors.push(`${name}: SKILL.md missing`);
      continue;
    }
    const skill = readFileSync(skillPath, 'utf8');
    if (!new RegExp(`^name: ${name}$`, 'm').test(skill)) {
      errors.push(`${name}: frontmatter name must equal its directory`);
    }
    if (!/^description: .+/m.test(skill)) errors.push(`${name}: description missing`);
    if (!existsSync(join(root, 'docs', 'es', 'skills', `${name}.md`))) {
      errors.push(`${name}: Spanish version missing`);
    }
    for (const match of skill.matchAll(/\]\((playbooks\/[^)]+)\)/g)) {
      if (!existsSync(join(skillsRoot, name, match[1]))) {
        errors.push(`${name}: linked playbook ${match[1]} missing`);
      }
    }
  }

  const routerPath = join(skillsRoot, 'nesstack-mode', 'SKILL.md');
  if (!existsSync(routerPath)) {
    errors.push('nesstack-mode: automatic router missing');
  } else {
    const router = readFileSync(routerPath, 'utf8');
    const normalizedRouter = router.replace(/\s+/g, ' ');
    if (/^disable-model-invocation:\s*true$/m.test(router)) {
      errors.push('nesstack-mode: automatic invocation is disabled');
    }
    if (!normalizedRouter.includes('Never implement routing as a regular expression or keyword search.')) {
      errors.push('nesstack-mode: intent routing must explicitly forbid keyword routing');
    }
    const spanishPath = join(root, 'docs', 'es', 'skills', 'nesstack-mode.md');
    if (existsSync(spanishPath)) {
      const spanish = readFileSync(spanishPath, 'utf8');
      for (const example of ['investiga', 'falla', 'agrega', 'compara', 'revisa', 'reanuda']) {
        if (!spanish.toLowerCase().includes(`"${example}`)) {
          errors.push(`nesstack-mode: Spanish paraphrase family "${example}" missing`);
        }
      }
    }
  }

  const deliveryPath = join(skillsRoot, 'pr-as-evidence', 'SKILL.md');
  if (!existsSync(deliveryPath)) {
    errors.push('pr-as-evidence: delivery-policy skill missing');
  } else {
    const delivery = readFileSync(deliveryPath, 'utf8');
    for (const [needle, label] of [
      ['`ready-pr`', 'safe default ceiling'],
      ['`merge`', 'autonomous merge ceiling'],
      ['Protected changes always stop for the owner', 'protected-change gate'],
      ['exact current head', 'exact-head gate'],
      ['trusted base branch or server configuration', 'trusted merge authority'],
    ]) {
      if (!delivery.includes(needle)) errors.push(`pr-as-evidence: ${label} missing`);
    }
  }

  const verificationPath = join(skillsRoot, 'verify-real-app', 'SKILL.md');
  if (!existsSync(verificationPath)) {
    errors.push('verify-real-app: real-app verification skill missing');
  } else {
    const verification = readFileSync(verificationPath, 'utf8').replace(/\s+/g, ' ');
    if (!verification.includes('disposable, credential-free, network-restricted sandbox')) {
      errors.push('verify-real-app: contributor execution sandbox missing');
    }
  }

  return { errors, skillNames };
}

const isMain = process.argv[1]
  && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMain) {
  const root = process.argv[2]
    ? resolve(process.argv[2])
    : resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const { errors, skillNames } = checkSkills(root);
  for (const error of errors) console.error(`FAIL ${error}`);
  if (errors.length) process.exitCode = 1;
  else {
    console.log(`skills: ${skillNames.length} checked; automatic intent-routing policy and playbook links present.`);
    console.log('Static checks only: no live semantic routing eval ran.');
  }
}
