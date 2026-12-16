#!/usr/bin/env node
// Wire types of the Atlas API from the backend's OpenAPI snapshot (F3-5, PLAN-FRONTEND D3: types only).
//
//   node scripts/api/openapi-types.mjs                  regenerate the types from api/openapi.json
//   node scripts/api/openapi-types.mjs --check          fail (exit 1) when the committed types are stale
//   node scripts/api/openapi-types.mjs --sync [file]    copy the backend snapshot to api/openapi.json, then regenerate
//   node scripts/api/openapi-types.mjs --drift [file]   fail (exit 1) when api/openapi.json differs from the backend
//
// [file] defaults to ../atlas-microservices/docs/api/openapi.json (sibling checkout of the backend repository).
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import openapiTS, { astToString } from 'openapi-typescript';
import * as prettier from 'prettier';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SNAPSHOT = join(ROOT, 'api', 'openapi.json');
const TARGET = join(ROOT, 'src', 'app', 'core', 'data-access', 'http', 'api-schema.generated.ts');
const BACKEND_SNAPSHOT = join(ROOT, '..', 'atlas-microservices', 'docs', 'api', 'openapi.json');
const HEADER = `/**
 * GENERATED FILE - DO NOT EDIT.
 * Source: api/openapi.json, the snapshot of atlas-microservices docs/api/openapi.json. Regenerate with
 * \`npm run api:sync\` (new snapshot) or \`npm run api:types\` (same snapshot). Use it through ./api-types.ts.
 */
`;

const rel = (file) => relative(ROOT, file);
const [mode = '--write', fileArg] = process.argv.slice(2);

/** Key-sorted JSON, so two snapshots compare by content, not by formatting. */
function canonical(value) {
  if (Array.isArray(value)) {
    return value.map(canonical);
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, canonical(value[key])]),
    );
  }
  return value;
}

const same = (a, b) => JSON.stringify(canonical(a)) === JSON.stringify(canonical(b));

/** Changed entries of one map in the document (`paths`, `components.schemas`) for the drift report. */
function changedKeys(label, ours = {}, theirs = {}) {
  const keys = new Set([...Object.keys(ours), ...Object.keys(theirs)]);
  return [...keys]
    .sort()
    .flatMap((key) =>
      !(key in ours)
        ? [`  + ${label} ${key} (backend only)`]
        : !(key in theirs)
          ? [`  - ${label} ${key} (snapshot only)`]
          : same(ours[key], theirs[key])
            ? []
            : [`  ~ ${label} ${key}`],
    );
}

function readJson(file) {
  if (!existsSync(file)) {
    console.error(`✗ ${file} not found`);
    process.exit(2);
  }
  return JSON.parse(readFileSync(file, 'utf8'));
}

async function generate() {
  const ast = await openapiTS(pathToFileURL(SNAPSHOT), { immutable: true, silent: true });
  const raw = HEADER + astToString(ast);
  const options = (await prettier.resolveConfig(TARGET)) ?? {};
  return prettier.format(raw, { ...options, filepath: TARGET });
}

if (mode === '--drift') {
  const backend = resolve(fileArg ?? BACKEND_SNAPSHOT);
  const ours = readJson(SNAPSHOT);
  const theirs = readJson(backend);
  if (same(ours, theirs)) {
    console.log(`✓ ${rel(SNAPSHOT)} matches the backend snapshot ${backend}`);
    process.exit(0);
  }
  const details = [
    ...(same(ours.info, theirs.info) ? [] : ['  ~ info']),
    ...changedKeys('path', ours.paths, theirs.paths),
    ...changedKeys('schema', ours.components?.schemas, theirs.components?.schemas),
  ];
  console.error(`✗ ${rel(SNAPSHOT)} differs from the backend snapshot ${backend}:`);
  console.error(details.length ? details.join('\n') : '  ~ other top-level members');
  console.error(
    '\nRun `npm run api:sync`, fix what the new types break in core/data-access/http, and commit the result.',
  );
  process.exit(1);
}

if (mode === '--sync') {
  const backend = resolve(fileArg ?? BACKEND_SNAPSHOT);
  readJson(backend);
  copyFileSync(backend, SNAPSHOT);
  console.log(`✓ copied ${backend} to ${rel(SNAPSHOT)}`);
}

const content = await generate();
if (mode === '--check') {
  const current = existsSync(TARGET) ? readFileSync(TARGET, 'utf8') : '';
  if (current !== content) {
    console.error(
      `✗ ${rel(TARGET)} is stale or hand-edited. Run \`npm run api:types\` and commit the result.`,
    );
    process.exit(1);
  }
  console.log(`✓ ${rel(TARGET)} matches ${rel(SNAPSHOT)}`);
} else if (mode === '--write' || mode === '--sync') {
  writeFileSync(TARGET, content);
  console.log(`✓ wrote ${rel(TARGET)}`);
} else {
  console.error(`Unknown option ${mode}. Use --check, --sync [file] or --drift [file].`);
  process.exit(2);
}
