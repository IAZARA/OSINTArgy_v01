import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, Copy, Cpu, Download, ExternalLink, Search, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from '@/lib/router'
import { useCases } from '@/context/CaseContext'
import SectionNavbar from '@components/Common/SectionNavbar'
import { aiModels, AI_INPUTS, AI_MODEL_REVIEW_DATE, AI_TASKS } from '@/data/aiModels'
import { createAIModelProject, filterAIModels, generateAIModelBrief } from '@/utils/aiModels'
import './AIModels.css'

const External = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}<ExternalLink size={14} aria-hidden="true" /></a>
)

function ModelDetail({ model, onClose }) {
  const dialogRef = useRef(null)
  const openerRef = useRef(document.activeElement)
  const [creating, setCreating] = useState(false)
  const { saveCase, isLoading, storageMode } = useCases()
  const navigate = useNavigate()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    dialogRef.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
      // Wait until React removes the modal and the rest of the page is no longer inert.
      requestAnimationFrame(() => openerRef.current?.focus())
    }
  }, [])

  const copyExample = async () => {
    try {
      await navigator.clipboard.writeText(model.example)
      toast.success('Ejemplo copiado.')
    } catch {
      toast.error('No se pudo copiar. Podés seleccionar el texto o descargar la ficha.')
    }
  }

  const downloadBrief = () => {
    const url = URL.createObjectURL(new Blob([generateAIModelBrief(model)], { type: 'text/markdown;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `${model.id}-osint.md`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const createCase = async () => {
    if (creating) return
    setCreating(true)
    try {
      const project = await saveCase(createAIModelProject(model))
      onClose()
      navigate(`/investigation-board/${project.id}?view=checklist`)
      toast.success('Caso creado con los pasos de evaluación.')
    } catch {
      toast.error('No se pudo crear el caso. Descargá la ficha para conservar el procedimiento.')
    } finally {
      setCreating(false)
    }
  }

  return (
    <dialog ref={dialogRef} className="ai-model-dialog" aria-labelledby="ai-model-title" onCancel={onClose} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="ai-model-dialog__inner">
        <header className="ai-model-dialog__header">
          <div><span className="ai-models-kicker">{model.publisher} / Ficha del modelo</span><h2 id="ai-model-title">{model.name}</h2><code>{model.modelId}</code></div>
          <button className="ai-model-button" aria-label="Cerrar ficha del modelo" onClick={onClose}><X size={20} /></button>
        </header>
        <p>{model.summary}</p>
        <dl className="ai-model-specs">
          <div><dt>Entrada</dt><dd>{model.inputs.map((id) => AI_INPUTS[id]).join(' · ')}</dd></div>
          <div><dt>Tamaño</dt><dd>{model.size}</dd></div>
          <div><dt>Idiomas</dt><dd>{model.languages}</dd></div>
          <div><dt>Licencia de los pesos</dt><dd>{model.license}</dd></div>
          <div><dt>Cómo ejecutarlo</dt><dd>{model.runtime}</dd></div>
          <div><dt>Equipo y preparación</dt><dd>{model.hardware}</dd></div>
        </dl>
        <p className="ai-model-note">{model.capability} El consumo real depende del runtime, la cuantización y el tamaño de entrada; no hay mediciones propias en este catálogo.</p>
        <section><h3>Aplicación en OSINT</h3><p>{model.useCase}</p><ol className="ai-model-workflow">{model.workflow.map((step) => <li key={step}>{step}</li>)}</ol></section>
        <section className="ai-model-limits"><h3>Qué revisar en el resultado</h3><ul>{model.limitations.map((limit) => <li key={limit}>{limit}</li>)}</ul></section>
        <section><div className="ai-model-section-heading"><h3>Ejemplo de trabajo</h3><button className="ai-model-button" onClick={copyExample}><Copy size={15} /> Copiar ejemplo</button></div><pre className="ai-model-example">{model.example}</pre></section>
        <section><h3>Fuentes del autor</h3><div className="ai-model-links"><External href={model.modelCard}>Modelo en Hugging Face</External><External href={model.repository}>Repositorio</External>{model.documentation && <External href={model.documentation}>Documentación de idiomas</External>}</div><p className="ai-model-note">Revisión documental: {AI_MODEL_REVIEW_DATE}. Consultá la licencia y las instrucciones de la versión que elijas.</p></section>
        <footer className="ai-model-detail-actions">
          <button className="ai-model-button ai-model-button--primary" disabled={creating || isLoading} onClick={createCase}>{creating ? 'Creando…' : 'Crear caso con este flujo'}<ArrowRight size={17} /></button>
          <button className="ai-model-button" onClick={downloadBrief}><Download size={17} /> Descargar ficha</button>
        </footer>
        <p className="ai-model-note">Se crea un caso con checklist para documentar tu evaluación. La ejecución del modelo se realiza en tu propio entorno.{storageMode === 'memory' && ' El almacenamiento está en modo temporal: exportá el caso antes de cerrar.'}</p>
      </div>
    </dialog>
  )
}

export default function AIModels() {
  const [query, setQuery] = useState('')
  const [task, setTask] = useState('')
  const [input, setInput] = useState('')
  const [selected, setSelected] = useState([])
  const [detail, setDetail] = useState(null)
  const filtered = useMemo(() => filterAIModels(aiModels, { query, task, input }), [query, task, input])
  const compared = selected.map((id) => aiModels.find((model) => model.id === id))
  const reset = () => { setQuery(''); setTask(''); setInput('') }
  const toggleComparison = (id) => setSelected((current) => current.includes(id)
    ? current.filter((item) => item !== id)
    : current.length < 3 ? [...current, id] : current)

  return (
    <div className="ai-models">
      <SectionNavbar context="Modelos de IA" active="models" />
      <div className="ai-models-main">
        <header className="ai-models-hero">
          <div><span className="ai-models-kicker"><Cpu size={16} /> Laboratorio de recursos</span><h1>Modelos de IA<br /><span>para investigar mejor.</span></h1><p>Elegí un modelo según la tarea, prepará una prueba con tus fuentes y documentá los resultados que puedas corroborar.</p></div>
          <aside><strong>{aiModels.length} modelos</strong><span>{Object.keys(AI_TASKS).length} tareas de investigación</span><span>Descargables desde Hugging Face</span><small>Fichas revisadas el {AI_MODEL_REVIEW_DATE}</small></aside>
        </header>
        <p className="ai-models-intro">Modelos con pesos de descarga gratuita en Hugging Face para ejecutar en tu equipo. Cada ficha incluye el enlace del autor y una guía de evaluación. La ejecución se realiza en tu entorno.</p>
        <section className="ai-model-filters" aria-label="Filtrar modelos">
          <label className="ai-model-search"><span><Search size={16} /> Buscar modelos</span><input type="search" placeholder="OCR, español, Qwen, entidades…" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <label><span>Tarea OSINT</span><select value={task} onChange={(event) => setTask(event.target.value)}><option value="">Todas las tareas</option>{Object.entries(AI_TASKS).map(([id, label]) => <option value={id} key={id}>{label}</option>)}</select></label>
          <label><span>Tipo de entrada</span><select value={input} onChange={(event) => setInput(event.target.value)}><option value="">Todas las entradas</option>{Object.entries(AI_INPUTS).map(([id, label]) => <option value={id} key={id}>{label}</option>)}</select></label>
        </section>
        <div className="ai-model-results"><p role="status">{filtered.length} de {aiModels.length} modelos · {selected.length}/3 en comparación</p><div className="ai-model-result-actions">{selected.length > 0 && <a className="ai-model-button" href="#ai-comparison-title">Ver comparación ({selected.length})</a>}{(query || task || input) && <button className="ai-model-button" onClick={reset}>Limpiar filtros</button>}</div></div>
        {filtered.length ? <section className="ai-model-grid" aria-label="Modelos disponibles">{filtered.map((model) => (
          <article key={model.id} className="ai-model-card">
            <div className="ai-model-card__meta"><span>{model.tasks.map((id) => AI_TASKS[id]).join(' · ')}</span><small>{model.license}</small></div>
            <h2>{model.name}</h2><p>{model.summary}</p>
            <div className="ai-model-card__source"><External href={model.modelCard}>Hugging Face · {model.modelId}</External></div>
            <div className="ai-model-card__facts"><span>{model.inputs.map((id) => AI_INPUTS[id]).join(' / ')}</span><span>{model.publisher}</span></div>
            <footer><button className="ai-model-button ai-model-button--primary" onClick={() => setDetail(model)} aria-label={`Ver ficha de ${model.name}`}>Ver ficha <ArrowRight size={16} /></button><button className="ai-model-button" onClick={() => toggleComparison(model.id)} aria-label={`Comparar ${model.name}`} aria-pressed={selected.includes(model.id)} disabled={!selected.includes(model.id) && selected.length >= 3}>{selected.includes(model.id) && <Check size={15} />} Comparar</button></footer>
          </article>
        ))}</section> : <section className="ai-model-empty"><h2>No hay modelos con esos filtros</h2><p>Probá otra tarea o quitá una condición.</p><button className="ai-model-button" onClick={reset}>Ver todos los modelos</button></section>}
        {compared.length > 0 && <section className="ai-model-comparison" aria-labelledby="ai-comparison-title">
          <div className="ai-model-section-heading"><div><h2 id="ai-comparison-title">Comparar modelos</h2><p>Hasta tres fichas. La selección se conserva al filtrar.</p></div><button className="ai-model-button" onClick={() => setSelected([])}>Vaciar comparación</button></div>
          <div className="ai-model-table-scroll" tabIndex={0} role="region" aria-label="Tabla comparativa de modelos"><table><caption>Capacidades y requisitos declarados; rendimiento pendiente de evaluación con tus fuentes.</caption><thead><tr><th scope="col">Criterio</th>{compared.map((model) => <th scope="col" key={model.id}>{model.name}<button className="ai-model-remove" onClick={() => toggleComparison(model.id)} aria-label={`Quitar ${model.name} de la comparación`}><X size={15} /></button></th>)}</tr></thead><tbody>{[
            ['Tarea', (model) => model.tasks.map((id) => AI_TASKS[id]).join(', ')],
            ['Entrada', (model) => model.inputs.map((id) => AI_INPUTS[id]).join(', ')],
            ['Idiomas', (model) => model.languages], ['Tamaño', (model) => model.size],
            ['Ejecución', (model) => model.runtime], ['Equipo', (model) => model.hardware],
            ['Licencia de pesos', (model) => model.license], ['Límite clave', (model) => model.limitations[0]]
          ].map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{compared.map((model) => <td key={model.id}>{value(model)}</td>)}</tr>)}<tr><th scope="row">Modelo descargable</th>{compared.map((model) => <td key={model.id}><External href={model.modelCard}>Hugging Face</External></td>)}</tr></tbody></table></div>
        </section>}
        <section className="ai-model-guide" aria-labelledby="ai-guide-title"><h2 id="ai-guide-title">De un resultado a un hallazgo</h2><ol><li><strong>Conservá la fuente.</strong> Guardá URL, fecha, página o marca temporal junto al original.</li><li><strong>Registrá la prueba.</strong> Anotá modelo, versión, configuración e instrucciones para poder repetirla.</li><li><strong>Corroborá antes de concluir.</strong> Contrastá nombres, cifras y citas; una salida generada empieza como información sin verificar.</li></ol></section>
      </div>
      {detail && <ModelDetail model={detail} onClose={() => setDetail(null)} />}
    </div>
  )
}
