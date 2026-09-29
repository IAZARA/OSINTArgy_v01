import { AI_INPUTS, AI_MODEL_REVIEW_DATE, AI_TASKS } from '../data/aiModels.js'
import { normalizeSearch } from '../components/GalaxyView/catalogModel.js'
import { createEmptyInvestigationProject, createInvestigationId } from './investigationProject.js'

export function filterAIModels(models, { query = '', task = '', input = '' } = {}) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean)
  return models.filter((model) => {
    if (task && !model.tasks.includes(task)) return false
    if (input && !model.inputs.includes(input)) return false
    const text = normalizeSearch([
      model.name, model.modelId, model.publisher, model.summary, model.useCase,
      model.languages, model.runtime, model.license, ...model.tasks.map((id) => AI_TASKS[id])
    ].join(' '))
    return terms.every((term) => text.includes(term))
  })
}

export function createAIModelProject(model) {
  const project = createEmptyInvestigationProject(`Evaluación: ${model.name}`, {
    objectiveType: 'custom',
    objective: model.useCase,
    description: `Modelo propuesto: ${model.modelId}\nFicha: ${model.modelCard}\nRevisión documental: ${AI_MODEL_REVIEW_DATE}. Registrar versión, parámetros y fuentes usadas.`,
    includeChecklist: false
  })
  project.checklist = [
    'Definir pregunta, alcance y fuentes públicas autorizadas.',
    ...model.workflow,
    'Registrar versión del modelo, configuración, errores y revisión humana.'
  ].map((label, index) => ({
    id: createInvestigationId('step'), sourceStepId: `${model.id}-${index + 1}`,
    label, description: index === 0 ? model.limitations.join(' ') : '',
    status: 'pending', toolNames: [model.name], internalTool: '/ai-models'
  }))
  return project
}

export function generateAIModelBrief(model) {
  return [
    `# ${model.name} — ficha de evaluación OSINT`, '',
    `Modelo: ${model.modelId}`, `Revisión documental: ${AI_MODEL_REVIEW_DATE}`,
    `Ficha del autor: ${model.modelCard}`, `Repositorio: ${model.repository}`,
    model.documentation ? `Documentación: ${model.documentation}` : '',
    `Licencia declarada de los pesos: ${model.license}`,
    `Tareas: ${model.tasks.map((id) => AI_TASKS[id]).join(', ')}`,
    `Entradas: ${model.inputs.map((id) => AI_INPUTS[id]).join(', ')}`, '',
    '## Aplicación propuesta', model.useCase, '',
    '## Preparación', model.runtime, model.hardware,
    'El consumo debe medirse con el runtime, la cuantización y los datos elegidos.', '',
    '## Procedimiento', ...model.workflow.map((step) => `- [ ] ${step}`), '',
    '## Límites y revisión', ...model.limitations.map((limit) => `- ${limit}`), '',
    '## Ejemplo de trabajo', model.example, '',
    '## Registro reproducible',
    '- Pregunta y alcance:', '- URL, fecha, página o marca temporal de cada fuente:',
    '- Hash del archivo original:', '- Revisión exacta del modelo y runtime:',
    '- Configuración e instrucciones utilizadas:', '- Resultado sin revisar:',
    '- Errores detectados y correcciones:', '- Evidencia que corrobora o contradice el resultado:',
    '- Persona revisora y fecha:', '',
    'Esta ficha prepara una evaluación externa. OSINTArgy no ha ejecutado ni medido estos modelos.'
  ].filter((line) => line !== undefined).join('\n')
}
