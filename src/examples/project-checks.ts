// Tiny, independent examples for the static project pages. All inputs are fictional.
export function canPublish(
  worker: string,
  lease: { owner: string; until: number },
  minute: number,
) {
  return worker === lease.owner && minute < lease.until
}

export function transferAction(source: string, target: string | undefined) {
  if (target === undefined) return 'copy'
  return source === target ? 'record' : 'review'
}

export function checkReference(source: string, printed: string, decoded: string) {
  if (printed !== decoded) return 'mismatch'
  return printed === source ? 'match' : 'wrongDocument'
}

export const examples = {
  umurbey: [
    { minute: 3, worker: 'A', lease: { owner: 'A', until: 4 } },
    { minute: 5, worker: 'B', lease: { owner: 'B', until: 8 } },
    { minute: 6, worker: 'A', lease: { owner: 'B', until: 8 } },
  ],
  files: [
    { source: 'AB', target: undefined },
    { source: 'CD', target: 'CD' },
    { source: 'EF', target: 'FE' },
  ],
  reports: [
    { source: 'R17', printed: 'R17', decoded: 'R17' },
    { source: 'R17', printed: 'R17', decoded: 'R18' },
    { source: 'R17', printed: 'R18', decoded: 'R18' },
  ],
} as const
