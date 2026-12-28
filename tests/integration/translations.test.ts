import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs'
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
      env: {
        ...process.env,
        ASTRO_TELEMETRY_DISABLED: '1',
        SITE_ORIGIN: 'https://portfolio.example',
        SITE_INDEXABLE: 'false',
        // Even a legacy environment setting must never publish application contact data.
        PORTFOLIO_PUBLIC_EMAIL: 'private@example.invalid',
      },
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
  const read = (file: string) => readFileSync(join(copy.path, 'dist', file), 'utf8')
  const sitemap = read('sitemap.xml')
  const en = 'https://portfolio.example/en/case-studies/example-en/'
  const tr = 'https://portfolio.example/tr/case-studies/example-tr/'
  for (const [locale, url] of [
    ['en', en],
    ['tr', tr],
  ] as const) {
    const html = read(`${locale}/case-studies/example-${locale}/index.html`)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`))
    assert.ok(html.includes(`rel="canonical" href="${url}"`))
    assert.ok(html.includes(`hreflang="en" href="${en}"`))
    assert.ok(html.includes(`hreflang="tr" href="${tr}"`))
    assert.ok(html.includes(`hreflang="x-default" href="${en}"`))
    assert.match(html, /noindex,nofollow/)
    assert.doesNotMatch(read(`${locale}/contact/index.html`), /mailto:|private@example\.invalid/)
  }
  assert.doesNotMatch(sitemap, /404\.html|sample-catalog/)
  assert.match(read('robots.txt'), /Disallow: \//)
})
