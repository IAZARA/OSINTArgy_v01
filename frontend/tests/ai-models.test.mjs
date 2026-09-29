import assert from 'node:assert/strict'
import test from 'node:test'
import { aiModels, AI_INPUTS, AI_TASKS } from '../src/data/aiModels.js'
import { createAIModelProject, filterAIModels, generateAIModelBrief } from '../src/utils/aiModels.js'
import { parseInvestigationProject, serializeInvestigationProject } from '../src/utils/investigationProject.js'

test('model cards have distinct checkpoints, known facets and primary sources', () => {
  assert.equal(new Set(aiModels.map((model) => model.id)).size, aiModels.length)
  assert.equal(new Set(aiModels.map((model) => model.modelId)).size, aiModels.length)
  for (const model of aiModels) {
    assert.ok(model.tasks.length && model.tasks.every((task) => AI_TASKS[task]))
    assert.ok(model.inputs.length && model.inputs.every((input) => AI_INPUTS[input]))
    assert.equal(model.modelCard, `https://huggingface.co/${model.modelId}`)
    assert.ok(['MIT', 'Apache-2.0'].includes(model.license), `${model.id}: revisar licencia de descarga`)
    assert.equal(new URL(model.repository).hostname, 'github.com')
    assert.ok(model.limitations.length >= 2)
    assert.ok(model.workflow.length >= 3)
    for (const field of ['license', 'hardware', 'runtime', 'languages', 'useCase', 'example']) assert.ok(model[field]?.trim(), `${model.id}: ${field}`)
  }
  for (const task of Object.keys(AI_TASKS)) assert.ok(aiModels.some((model) => model.tasks.includes(task)))
})

test('model search handles accents and intersects query, task and input', () => {
  assert.deepEqual(filterAIModels(aiModels, { query: 'TRANSCRIPCION español', task: 'audio', input: 'audio' }).map((model) => model.id), ['whisper-turbo'])
  assert.equal(filterAIModels(aiModels, { query: 'búsqueda', task: 'search', input: 'text' }).length, 2)
  assert.equal(filterAIModels(aiModels, { query: 'Qwen', input: 'audio' }).length, 0)
  assert.equal(filterAIModels(aiModels, { task: 'missing' }).length, 0)
  assert.equal(filterAIModels(aiModels, { query: '   ' }).length, aiModels.length)
})

test('each model starts an independent case with pending steps and no fabricated evidence', () => {
  for (const model of aiModels) {
    const first = createAIModelProject(model)
    const second = createAIModelProject(model)
    assert.notEqual(first.id, second.id)
    assert.equal(first.objectiveType, 'custom')
    assert.equal(first.checklist.length, model.workflow.length + 2)
    assert.ok(first.checklist.every((step) => step.status === 'pending'))
    assert.equal(new Set([...first.checklist, ...second.checklist].map((step) => step.id)).size, first.checklist.length * 2)
    assert.deepEqual(first.findings, [])
    assert.deepEqual(first.entities, [])
    assert.ok(first.description.includes(model.modelCard))
    first.checklist[1].status = 'completed'
    const restored = parseInvestigationProject(serializeInvestigationProject(first))
    assert.equal(restored.checklist[1].status, 'completed')
    assert.equal(second.checklist[1].status, 'pending')
    assert.deepEqual(restored.checklist.map((step) => step.label), first.checklist.map((step) => step.label))
  }
})

test('downloadable model briefs retain provenance, limits and an unfilled evaluation record', () => {
  for (const model of aiModels) {
    const markdown = generateAIModelBrief(model)
    for (const value of [model.modelId, model.modelCard, model.repository, model.license, ...model.workflow, ...model.limitations]) assert.ok(markdown.includes(value))
    assert.ok(markdown.includes('Resultado sin revisar:'))
    assert.ok(markdown.includes('OSINTArgy no ha ejecutado ni medido estos modelos.'))
    assert.ok(!markdown.includes('undefined'))
  }
})
