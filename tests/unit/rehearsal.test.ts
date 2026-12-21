import assert from 'node:assert/strict'
import test from 'node:test'
import { checkTranslation } from '../../src/lib/rehearsal.ts'

test('a 200 response alone cannot prove that the Turkish translation is available', () => {
  assert.equal(checkTranslation({ status: 200, language: 'en' }), 'wrongLanguage')
  assert.equal(checkTranslation({ status: 200, language: 'tr' }), 'complete')
  assert.equal(checkTranslation({ status: 404 }), 'missing')
})
