# Can a former lease holder reopen a booked slot?

On 2026-12-28, two independent PostgreSQL sessions competed for one
fictional calendar row. The current holder saved the booking. A stale
copy changed zero rows with the guard and reopened the slot without it.
The control ran inside a transaction that was rolled back.

## Reproduce the experiment

Use the [project Node version](../../.nvmrc) and a regular user account.
Run the command for your platform from the project root. The driver and
server binaries stay in an ignored directory outside the application’s
dependency tree.

Windows x64

```sh
npm install --prefix .local/phase-11/pg --ignore-scripts --save-exact pg@8.23.1 @embedded-postgres/windows-x64@18.7.0-beta.19
```

Linux x64

```sh
npm install --prefix .local/phase-11/pg --save-exact pg@8.23.1 @embedded-postgres/linux-x64@18.7.0-beta.19
```

Then run the [experiment](../../scripts/experiments/postgres.mjs).

```sh
node scripts/experiments/postgres.mjs
```

The [runner](../../scripts/experiments/temporary-postgres.mjs) initializes
a fresh cluster with a random password, binds to an ephemeral IPv4 loopback
port and disables Unix sockets. It accepts no database URL or existing data
directory. On completion it stops the server and removes that run’s files.
An assertion failure fails the command. Timing variation is expected.

Standard output contains the observations. Only use `--record` when
intentionally replacing the [reviewed sample](../../src/data/lease-benchmark.json).
Run `npx prettier --write src/data/lease-benchmark.json` and
`node --test tests/unit/postgres-evidence.test.ts` after recording. Review
the environment, table below and both translations together. The unit
tests check the stored values and summary arithmetic. Rerunning the
database exercise is a separate step.

## What the two sessions did

The [write predicate](../../src/examples/save-availability.sql) is the
one used in the [SQLite exercise](../../tests/unit/ownership.test.ts).
Only parameter names change for PostgreSQL. The test supplies integer
clock ticks so it can hit the exact expiry boundary.

| Tick | Operation | Observation |
| ---: | --- | --- |
| 8 | A has a copy showing an open slot. B tries to renew using another ID. | Renewal changes zero rows. |
| 9 | A renews its lease from tick 10 to tick 12. | One row changes. |
| 10 | B tries to acquire the lease. | The extension prevents takeover. |
| 12 | A attempts a write and renewal at expiry. | Both affect zero rows while A’s original ID is still present. |
| 12 | B acquires a lease until 22 and holds the transaction open. A requests a new lease too. | B observes its own session among A’s blockers using `pg_blocking_pids`. |
| 13 | B saves the booked slot and commits. | B updates one row. A’s waiting acquisition returns zero rows. |
| 14 | A submits its old copy with the old ID while B’s lease is valid. | The guarded write affects zero rows. The slot stays booked. |
| 14 | A repeats the write using only the slot key. | One row changes. A sees the slot reopen, then rolls back. |

This is one controlled ordering at `READ COMMITTED`. It exercises actual
row contention across two database connections with one Node process.
It leaves scheduler integration, clock selection, network faults, external
side effects and other interleavings open.

## A separate batch measurement

PostgreSQL 18.7 on Windows x64, Node 24.18.0 and pg 8.23.1. One client
issued one auto-committed `UPDATE` per batch. Before each measurement the
runner emptied the table, populated 5,000 open slots with the same valid
lease and ran `ANALYZE`. Each statement closed all 5,000 slots. The two
variants differ only in whether the lease ID and expiry predicates are
present. Each pair alternates which variant runs first. Four warm-up pairs
were discarded and 20 measured pairs retained.

| Predicate | Median per batch | Minimum | Maximum |
| --- | ---: | ---: | ---: |
| Slot range, lease ID and expiry | 37.8475 ms | 24.892 ms | 146.183 ms |
| Slot range alone | 47.8475 ms | 26.355 ms | 111.840 ms |

The timer spans the driver call through its response, including loopback
traffic and commit. It excludes setup and verification. The two ranges
overlap substantially. Local load, caches, storage and scheduling can
move the numbers. These samples establish neither a speed advantage nor
a production latency estimate. The timing run has no competing writer
and measures a full batch, so it cannot quantify contention or the cost
of saving one appointment.
