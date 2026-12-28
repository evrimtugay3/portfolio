import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { cpSync, copyFileSync, mkdtempDisposableSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { stdout } from 'node:process'
import { setTimeout as delay } from 'node:timers/promises'
import { URL } from 'node:url'

const { fetch, AbortSignal } = globalThis

const root = 'artifacts/portfolio'
const revision = readFileSync(join(root, 'site/revision.txt'), 'utf8').trim()
assert.equal(revision, execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim())
const english = '/en/case-studies/portfolio-release/'
const turkish = '/tr/case-studies/portfoy-yayini/'
const other = '/tr/case-studies/api-yetkileri/'
const docker = (...args) =>
  execFileSync('docker', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim()

async function inspect(image, damaged) {
  const container = docker(
    'run',
    '--detach',
    '--read-only',
    '--tmpfs',
    '/tmp:size=16m,mode=1777',
    '--cap-drop=ALL',
    '--security-opt',
    'no-new-privileges:true',
    '--memory',
    '64m',
    '--cpus',
    '0.5',
    '--pids-limit',
    '64',
    '--publish',
    '127.0.0.1::8080',
    image,
  )
  try {
    const origin = 'http://' + docker('port', container, '8080/tcp')
    const get = (path) =>
      fetch(new URL(path, origin), { redirect: 'manual', signal: AbortSignal.timeout(4000) })
    let ready = false
    for (let attempt = 0; attempt < 35; attempt++) {
      try {
        if ((await (await get('/healthz')).text()).trim() === 'ok') {
          ready = true
          break
        }
      } catch {
        /* worker starting */
      }
      await delay(200)
    }
    assert.ok(ready, 'Nginx did not become ready')
    assert.equal(docker('exec', container, 'id', '-u'), '101')
    assert.equal((await (await get('/revision.txt')).text()).trim(), revision)
    const read = async (path) => {
      const response = await get(path)
      assert.equal(response.status, 200, path)
      assert.equal(response.headers.get('cache-control'), 'no-cache')
      return response.text()
    }
    const report = async (path) => {
      const response = await get(path)
      if (response.status !== 200) return String(response.status)
      return (await response.text()).match(/<html[^>]* lang="([a-z]+)"/)?.[1] ?? 'unknown'
    }
    assert.equal(await report(english), 'en')
    if (damaged) {
      assert.equal(await report(turkish), '404')
      assert.equal(await report(other), 'en')
      stdout.write(
        'Damaged candidate detected. Health 200, missing TR page 404 and wrong-language TR page 200/en.\n',
      )
      return
    }
    const redirect = await get('/')
    assert.equal(redirect.status, 302)
    assert.equal(redirect.headers.get('location'), '/en/')
    assert.equal(await report(turkish), 'tr')
    assert.equal(await report(other), 'tr')
    // A different article in the right language would pass a language-only check.
    let pages = 0
    const site = join(root, 'site')
    for (const file of readdirSync(site, { recursive: true, encoding: 'utf8' })) {
      const relative = file.replaceAll('\\', '/')
      if (!/^(en|tr)\/.*index\.html$/.test(relative)) continue
      const path = '/' + relative.slice(0, -'index.html'.length)
      const html = await read(path)
      assert.ok(html === readFileSync(join(site, file), 'utf8'), 'Unexpected document at ' + path)
      assert.equal(html.match(/<html[^>]* lang="([a-z]+)"/)?.[1], relative.split('/')[0], path)
      pages++
    }
    assert.ok(pages > 0)
    stdout.write(`Compared ${pages} localized responses to the staged HTML.\n`)
    for (const path of ['/missing/', '/_astro/missing.abcdefgh.js', '/.env', '/.git/config']) {
      const response = await get(path)
      assert.equal(response.status, 404, path)
      assert.match(await response.text(), /Sayfa bulunamadı/)
      assert.equal(response.headers.get('cache-control'), 'no-cache')
    }
    const html = await read('/en/')
    const asset = html.match(/href="(\/_astro\/[^"]+\.css)"/)?.[1]
    assert.ok(asset)
    const css = await get(asset)
    assert.equal(css.status, 200)
    assert.match(css.headers.get('cache-control'), /immutable/)
    for (const locale of ['en', 'tr']) {
      for (const path of [
        `/resume/evrim-tugay-mutlu-${locale}.pdf`,
        `/examples/workshop-${locale}.pdf`,
      ]) {
        const pdf = await get(path)
        assert.equal(pdf.status, 200)
        assert.equal(pdf.headers.get('content-type'), 'application/pdf')
        assert.equal(pdf.headers.get('cache-control'), 'no-cache')
      }
    }
    await read('/robots.txt')
    await read('/sitemap.xml')
    stdout.write('Validated revision, pages, locale, error responses, assets and PDF caching.\n')
  } catch (error) {
    docker('logs', '--tail', '15', container)
    throw error
  } finally {
    docker('rm', '-f', container)
  }
}

const fixture = mkdtempDisposableSync(join(tmpdir(), 'portfolio-test-'))
const tag = 'portfolio-check-' + randomUUID()
const tags = []
try {
  docker('compose', '-f', join(root, 'compose.yaml'), 'config', '--quiet')
  docker('build', '--quiet', '--tag', tag, root)
  tags.push(tag)
  await inspect(tag, false)
  // Only the throwaway copy receives the two deliberate faults.
  const missing = join(root, 'site', turkish, 'index.html')
  cpSync(root, fixture.path, {
    recursive: true,
    filter: (path) => resolve(path) !== resolve(missing),
  })
  copyFileSync(
    join(root, 'site', english, 'index.html'),
    join(fixture.path, 'site', other, 'index.html'),
  )
  docker('build', '--quiet', '--tag', tag + '-faults', fixture.path)
  tags.push(tag + '-faults')
  await inspect(tag + '-faults', true)
  await inspect(tag, false)
  stdout.write('Restored the original image without rebuilding.\n')
} finally {
  fixture.remove()
  for (const image of tags) docker('image', 'rm', image)
}
