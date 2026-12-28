import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { mkdtemp, rm, unlink, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createServer } from 'node:net'
import { join } from 'node:path'
import process from 'node:process'
import { fileURLToPath, URL } from 'node:url'

const lab = fileURLToPath(new URL('../../.local/phase-11/pg/', import.meta.url))
const requireLab = createRequire(join(lab, 'package.json'))
const { Client } = requireLab('pg')
const os = process.platform === 'win32' ? 'windows' : process.platform
const { initdb, pg_ctl: pgCtl } = requireLab(`@embedded-postgres/${os}-${process.arch}`)
const host = '127.0.0.1'

function availablePort() {
  return new Promise((resolve, reject) => {
    const socket = createServer()
    socket.on('error', reject)
    socket.listen(0, host, () => {
      const { port } = socket.address()
      socket.close(() => resolve(port))
    })
  })
}

export async function withWorkers(run) {
  const port = await availablePort()
  const user = 'experiment'
  const password = randomBytes(32).toString('hex')
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^PG/i.test(key)))
  const config = {
    host,
    port,
    user,
    password,
    database: 'postgres',
    ssl: false,
    connectionTimeoutMillis: 5000,
    statement_timeout: 10000,
    options: '-c default_transaction_isolation=read\\ committed',
  }
  const workers = [new Client(config), new Client(config)]
  const folder = await mkdtemp(join(lab, 'run-'))
  const data = join(folder, 'data')
  const pwfile = join(folder, 'password')
  // Do not pass a pipe to the long-lived server on Windows, as pg_ctl would never return.
  const execute = (tool, ...args) =>
    execFileSync(tool, ['-D', data, ...args], {
      env,
      windowsHide: true,
      stdio: ['ignore', 'ignore', 'inherit'],
    })
  let started = false
  try {
    await writeFile(pwfile, password + '\n', { mode: 0o600 })
    execute(
      initdb,
      '-U',
      user,
      '--auth=scram-sha-256',
      '--no-locale',
      '-E',
      'UTF8',
      '--pwfile=' + pwfile,
    )
    await unlink(pwfile)
    execute(
      pgCtl,
      '-w',
      '-l',
      join(folder, 'server.log'),
      '-o',
      `-h ${host} -p ${port} -c unix_socket_directories=`,
      'start',
    )
    started = true
    for (const worker of workers) await worker.connect()
    return await run(...workers)
  } finally {
    await Promise.allSettled(workers.map((client) => client.end()))
    if (started) execute(pgCtl, '-w', '-m', 'fast', 'stop')
    await rm(folder, { recursive: true, force: true, maxRetries: 5 })
  }
}
