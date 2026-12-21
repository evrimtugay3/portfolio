import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempDisposableSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const cli = fileURLToPath(new URL('./bin/astro.mjs', import.meta.resolve('astro/package.json')))

test('Astro rejects an unpaired article and accepts the corrected pair', (t) => {
  // Keep the build inside the workspace for dependency resolution, away from the real dist.
  const reports = resolve('test-results')
  mkdirSync(reports, { recursive: true })
  const copy = mkdtempDisposableSync(join(reports, 'translations-'))
  t.after(() => copy.remove())

  for (const name of ['src', 'astro.config.mjs', 'package.json', 'tsconfig.json']) {
    cpSync(name, join(copy.path, name), { recursive: true })
  }

  function addArticle(locale: 'en' | 'tr') {
    const file = join(copy.path, 'src/content/case-studies', locale, 'fixture.md')
    writeFileSync(
      file,
      `---
caseId: translation-fixture
locale: ${locale}
slug: example-${locale}
status: published
title: Fixture
summary: Synthetic article for a disposable build.
---

Fixture.
`,
    )
  }

  function build() {
    const result = spawnSync(process.execPath, [cli, 'build'], {
      cwd: copy.path,
      encoding: 'utf8',
      timeout: 60_000,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
    })
    if (result.error) throw result.error
    return { status: result.status, output: result.stdout + result.stderr }
  }

  addArticle('en')
  const broken = build()
  assert.notEqual(broken.status, 0)
  assert.match(
    broken.output,
    /Missing published tr translation for case-studies\/translation-fixture/,
  )

  addArticle('tr')
  const fixed = build()
  assert.equal(fixed.status, 0, fixed.output)
})
