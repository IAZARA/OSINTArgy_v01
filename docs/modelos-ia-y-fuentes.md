# Modelos de IA y ampliación de fuentes

Revisión documental: **29 de septiembre de 2026**.

## Cambios implementados

- Ruta `/ai-models`, accesible desde la Galaxia, el menú de herramientas, el menú móvil y la navegación de las secciones.
- Ocho checkpoints concretos, siete tareas y filtros combinables por tarea, entrada y búsqueda sin acentos.
- Comparación de hasta tres modelos, con selección conservada al filtrar.
- Fichas con pesos, repositorio, licencia declarada, requisitos cualitativos, limitaciones y un ejemplo de trabajo.
- Descarga Markdown con registro de procedencia, configuración y revisión humana.
- Creación de un caso local con checklist pendiente. No genera entidades ni hallazgos ficticios ni modifica los casos anteriores.
- Veinte recursos nuevos en el catálogo: nueve fuentes y once repositorios. Total: 505 recursos y 84 enlaces clasificados como repositorios.
- Estado visible en las fichas y filtro por estado; Twint queda señalado como archivado conforme al [repositorio del mantenedor](https://github.com/twintproject/twint).
- El validador ahora comprueba que cada subcategoría pertenezca a su categoría y que todo el contenido del fallback coincida, además de los IDs.

## Alcance del apartado

Es un catálogo con guías para preparar evaluaciones. La aplicación no instala pesos, ejecuta inferencia ni conecta proveedores. Los ejemplos y los usos OSINT son propuestas editoriales. No se publican benchmarks propios ni cifras de RAM/VRAM sin medir.

Todos los modelos seleccionados ofrecen pesos descargables gratuitamente desde el repositorio de su autor en Hugging Face, con licencia Apache-2.0 o MIT. Cada tarjeta enlaza directamente al checkpoint. Los servicios de inferencia de pago quedan fuera de este apartado; el equipo y la ejecución local requieren recursos propios.

La API pública de Hugging Face confirmó `private: false` y `gated: false` en los ocho repositorios durante la revisión. Se contrastó también la licencia declarada de cada uno.

Los requisitos dependen del runtime, la cuantización, el lote y la entrada. La licencia indicada corresponde al checkpoint enlazado; una conversión o un servicio alojado puede tener condiciones diferentes. Las capacidades anunciadas por un autor deben probarse con las fuentes de cada investigación.

## Modelos y evidencia primaria

| Modelo | Aplicación propuesta | Ficha del autor |
| --- | --- | --- |
| Qwen3 Embedding 0.6B | Recuperación semántica de fragmentos | [Qwen](https://huggingface.co/Qwen/Qwen3-Embedding-0.6B) |
| BGE-M3 | Recuperación multilingüe e híbrida | [BAAI](https://huggingface.co/BAAI/bge-m3) |
| Qwen3 Reranker 0.6B | Priorización de candidatos recuperados | [Qwen](https://huggingface.co/Qwen/Qwen3-Reranker-0.6B) |
| GLiNER multi v2.1 | Extracción de menciones con etiquetas configurables | [Urchade Zaratiana](https://huggingface.co/urchade/gliner_multi-v2.1) |
| PP-OCRv5 latino | Reconocimiento de líneas de texto | [PaddlePaddle](https://huggingface.co/PaddlePaddle/latin_PP-OCRv5_mobile_rec) |
| Whisper large-v3-turbo | Transcripción con revisión del audio | [OpenAI](https://huggingface.co/openai/whisper-large-v3-turbo) |
| Qwen3 VL 4B Instruct | Descripción de señales visuales | [Qwen](https://huggingface.co/Qwen/Qwen3-VL-4B-Instruct) |
| Qwen3 4B Instruct 2507 | Síntesis limitada a fragmentos aportados | [Qwen](https://huggingface.co/Qwen/Qwen3-4B-Instruct-2507) |

La ficha de PP-OCRv5 contiene texto incongruente sobre el idioma. Para la cobertura de español y portugués se usa la [documentación multilingüe del proyecto](https://paddlepaddle.github.io/PaddleOCR/latest/en/version3.x/algorithm/PP-OCRv5/PP-OCRv5_multi_languages.html). Es un reconocedor de líneas: para páginas completas se necesita la etapa de detección.

La evaluación debe conservar el original, referencias de página o tiempo, versión del modelo y errores. La similitud semántica mide cercanía; el reranker mide relevancia. Ninguna de esas puntuaciones acredita veracidad. Una transcripción, entidad extraída o descripción visual requiere corroboración antes de incorporarse como hecho al informe.

## Fuentes incorporadas

| Fuente oficial | Utilidad y alcance |
| --- | --- |
| [Boletín Oficial PBA](https://boletinoficial.gba.gob.ar/) | Actos y publicaciones provinciales por fecha y sección. |
| [CNV: emisoras](https://www.argentina.gob.ar/cnv/empresas) | Entidades reguladas, hechos relevantes y publicaciones bajo supervisión. |
| [CONAE: geoportal](https://geoportal.conae.gov.ar/mapstore/) | Visores temáticos y productos geoespaciales; revisar fecha y resolución. |
| [CEPALSTAT](https://statistics.cepal.org/portal/cepalstat/index.html?lang=es) | Indicadores y contexto estadístico regional. |
| [GLEIF: LEI Search](https://search.gleif.org/) | Desambiguación de entidades con LEI; cobertura limitada a entidades registradas. |
| [Open Contracting Data Registry](https://data.open-contracting.org/) | Datasets OCDS, cobertura y observaciones de calidad. |
| [Banco Mundial](https://data.worldbank.org/) | Series e indicadores agregados con metadatos. |
| [Open Supply Hub](https://opensupplyhub.org/) | Instalaciones y contribuciones públicas sobre cadenas de suministro; funciones avanzadas pueden requerir cuenta o pago. |
| [Bellingcat Toolkit](https://bellingcat.gitbook.io/toolkit) | Guías y límites de herramientas; destino enlazado desde la [publicación oficial](https://www.bellingcat.com/resources/2024/09/24/bellingcat-online-investigations-toolkit/). |

Las entradas nuevas usan valoración y contador de uso en cero: no se inventan métricas de popularidad. El registro y costo corresponden a la consulta pública básica, con condiciones adicionales descritas cuando aplican.

## Repositorios incorporados

Se comprobó la URL canónica y el estado no archivado mediante la API pública de GitHub durante esta revisión. Esto verifica disponibilidad del proyecto, no que todas sus funciones se hayan ejecutado localmente.

- [Docling](https://github.com/docling-project/docling): conversión documental.
- [GLiNER](https://github.com/urchade/GLiNER): extracción de entidades.
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR): OCR.
- [faster-whisper](https://github.com/SYSTRAN/faster-whisper): transcripción.
- [Sentence Transformers](https://github.com/huggingface/sentence-transformers): embeddings y reranking; se usa su ubicación canónica actual.
- [FlagEmbedding](https://github.com/FlagOpen/FlagEmbedding): recuperación con BGE.
- [Qwen3 Embedding](https://github.com/QwenLM/Qwen3-Embedding): recuperación y reranking.
- [Qwen3-VL](https://github.com/QwenLM/Qwen3-VL): entrada visual.
- [llama.cpp](https://github.com/ggml-org/llama.cpp): inferencia con modelos compatibles GGUF.
- [MLX LM](https://github.com/ml-explore/mlx-lm): ejecución compatible con Apple silicon.
- [Qwen3](https://github.com/QwenLM/Qwen3): modelos de lenguaje y ejemplos.

## Mantenimiento y validación

Datos del apartado: `frontend/src/data/aiModels.js`. Catálogo general: `frontend/src/data/tools/*.json`; regenerar el fallback con `npm run sync:data`.

Comprobaciones de la entrega:

```sh
npm test
npm --prefix frontend run lint
npm --prefix frontend run build
npm run validate:data
npm audit --omit=dev
npm --prefix frontend audit --omit=dev
npm --prefix backend audit --omit=dev
git diff --check
```

Las pruebas del apartado cubren búsqueda combinada, procedencia, creación independiente de casos, ausencia de evidencia generada, exportación y conservación del progreso. La revisión de navegador debe cubrir también comparación, descarga, portapapeles, cierre con Escape, foco, creación de caso y tamaños móviles.

La auditoría de dependencias motivó parches compatibles de `joi` y `sharp` y actualizaciones de dependencias de desarrollo. Referencias: [Joi](https://github.com/advisories/GHSA-6w3j-5fw6-r9vr), [Sharp](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c).

### Resultado local de la revisión

- 67 pruebas aprobadas: cuatro de scripts, 55 de frontend y ocho de backend; lint, build y catálogo aprobados.
- Cero vulnerabilidades en las auditorías npm tras actualizar las dependencias compatibles.
- Las 20 URLs incorporadas y las ocho fichas de Hugging Face respondieron HTTP 200. Se corrigió el destino de Bellingcat a GitBook antes de la entrega. No se ejecutaron los servicios externos ni los modelos.
- Navegador: filtros combinados, estado archivado, repositorios, navegación móvil, ocho enlaces directos a Hugging Face, comparación y límite de tres, descarga Markdown, portapapeles y cierre con restauración de foco.
- Caso de prueba: cinco pasos pendientes iniciales, cero hallazgos; el progreso de un paso se conservó al recargar y exportar JSON.
- Vista de modelos sin desbordamiento de página a 320, 360, 390 y 1440 px. La tabla comparativa usa desplazamiento horizontal dentro de su contenedor.
- Prueba de humo de Sharp: creación, redimensionado, PNG y metadatos correctos; validación de Joi correcta.

El build mantiene un aviso por el tamaño del bundle principal, cercano a 502 kB antes de compresión. La nueva sección se carga como un módulo separado. La comprobación HTTP no equivale a una auditoría completa de los 505 recursos históricos.
