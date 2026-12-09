import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, fetch } from '@nuxt/test-utils/e2e'

const BOM = [0xef, 0xbb, 0xbf]

// Read raw bytes: `Response.text()` decodes with `TextDecoder`, which strips a leading BOM.
async function getText(path: string) {
  const res = await fetch(path)
  expect(res.status).toBe(200)
  const bytes = new Uint8Array(await res.arrayBuffer())
  return { bytes, text: new TextDecoder('utf-8', { ignoreBOM: true }).decode(bytes) }
}

describe('hooks', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/hooks', import.meta.url)),
  })

  it('reads notes and bom from the options modified by the llms:generate hook', async () => {
    const { bytes, text } = await getText('/llms.txt')
    expect([...bytes.subarray(0, 3)]).toEqual(BOM)
    expect(text).toContain('## Notes')
    expect(text).toContain('- Note added by the `llms:generate` hook')
  })

  it('reads bom and contents from the llms:generate:full hook', async () => {
    const { bytes, text } = await getText('/llms-full.txt')
    expect([...bytes.subarray(0, 3)]).toEqual(BOM)
    expect(text).toContain('Content added by the `llms:generate:full` hook')
  })
})
