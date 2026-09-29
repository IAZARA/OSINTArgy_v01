import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

test('catalog validation script passes', () => {
  execFileSync('node', ['scripts/validate-catalog.mjs'], {
    cwd: new URL('../..', import.meta.url),
    stdio: 'pipe'
  })
})

test('fallback sync is deterministic', () => {
  const repoRoot = new URL('../..', import.meta.url)
  const fallbackPath = new URL('frontend/src/data/tools.json', repoRoot)
  const before = readFileSync(fallbackPath, 'utf8')

  execFileSync('node', ['scripts/sync-tools-fallback.mjs'], {
    cwd: repoRoot,
    stdio: 'pipe'
  })

  const after = readFileSync(fallbackPath, 'utf8')
  assert.equal(after, before)
})

const invalidCatalogResult = (mutate) => {
  const root = mkdtempSync(join(tmpdir(), 'osintargy-catalog-'))
  try {
    mkdirSync(join(root, 'scripts'), { recursive: true })
    mkdirSync(join(root, 'frontend/src/data/tools'), { recursive: true })
    copyFileSync(new URL('../validate-catalog.mjs', import.meta.url), join(root, 'scripts/validate-catalog.mjs'))
    const data = JSON.parse(readFileSync(new URL('../../frontend/src/data/tools/buscadores-generales.json', import.meta.url)))
    const categories = JSON.parse(readFileSync(new URL('../../frontend/src/data/categories.json', import.meta.url)))
    const catalog = { category: data.category, tools: [structuredClone(data.tools[0])] }
    const fallback = { tools: structuredClone(catalog.tools) }
    mutate(catalog, fallback)
    writeFileSync(join(root, 'frontend/src/data/tools/example.json'), JSON.stringify(catalog))
    writeFileSync(join(root, 'frontend/src/data/tools.json'), JSON.stringify(fallback))
    writeFileSync(join(root, 'frontend/src/data/categories.json'), JSON.stringify(categories))
    try {
      execFileSync('node', ['scripts/validate-catalog.mjs'], { cwd: root, stdio: 'pipe' })
      assert.fail('Invalid catalog unexpectedly passed validation')
    } catch (error) {
      assert.equal(error.status, 1)
      return error.stderr.toString()
    }
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test('validator rejects stale fallback metadata even when IDs match', () => {
  const result = invalidCatalogResult((catalog, fallback) => { fallback.tools[0].description = 'Descripción antigua' })
  assert.match(result, /contenido desactualizado/)
})

test('validator rejects a globally valid subcategory under the wrong category', () => {
  const result = invalidCatalogResult((catalog, fallback) => {
    catalog.tools[0].subcategory = 'plataformas-principales'
    fallback.tools[0].subcategory = 'plataformas-principales'
  })
  assert.match(result, /subcategory no pertenece/)
})
