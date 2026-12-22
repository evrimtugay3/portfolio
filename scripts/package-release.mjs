import { execFileSync } from 'node:child_process'
import {
  cpSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { env, stdout } from 'node:process'
import { URL } from 'node:url'

const revision = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const files = readdirSync('dist', { recursive: true, encoding: 'utf8' })
const allowed =
  /^(?:_astro\/[\w.-]+|(?:en|tr)\/(?:[\w-]+\/)*index\.html|(?:index|404)\.html|favicon\.svg|robots\.txt|sitemap\.xml|social-(?:en|tr)\.png|resume\/evrim-tugay-mutlu-(?:en|tr)\.pdf|licenses\/[\w-]+\.txt)$/
let bytes = 0
let count = 0
for (const file of files) {
  const stats = lstatSync(join('dist', file))
  if (stats.isDirectory()) continue
  if (!stats.isFile() || !allowed.test(file.replaceAll('\\', '/')) || file.length > 210)
    throw new Error(`Unexpected build file: ${file}`)
  bytes += stats.size
  count++
}
if (count > 1494 || bytes > 15 * 1024 * 1024)
  throw new Error('Release exceeds the static bundle limits')
for (const file of ['404.html', 'en/index.html', 'tr/index.html', 'sitemap.xml', 'robots.txt']) {
  if (!existsSync(join('dist', file))) throw new Error('Missing ' + file)
}
const robots = readFileSync('dist/robots.txt', 'utf8')
if (env.SITE_INDEXABLE === 'true') {
  if (
    !env.SITE_ORIGIN ||
    !robots.includes('Sitemap: ' + new URL('/sitemap.xml', env.SITE_ORIGIN).href)
  )
    throw new Error('Rebuild for the approved origin before packaging')
} else if (!robots.includes('Disallow: /'))
  throw new Error('Indexing must be explicitly enabled for this build')

const target = 'artifacts/portfolio'
mkdirSync('artifacts', { recursive: true })
if (existsSync(target))
  throw new Error('Move the previous artifacts/portfolio directory before staging a new release')
mkdirSync(target)
for (const name of ['Dockerfile', 'compose.yaml', 'nginx.conf', '.dockerignore'])
  cpSync(join('deploy', name), join(target, name))
cpSync('dist', join(target, 'site'), { recursive: true })
writeFileSync(join(target, 'site', 'revision.txt'), revision + '\n')
stdout.write(`Staged ${count} site files (${bytes} bytes) for ${revision}.\n`)
