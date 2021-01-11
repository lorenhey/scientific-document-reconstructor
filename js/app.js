/**
 * app.js — Interfaz estática autónoma para scientific-document-reconstructor.
 * Sin frameworks ni CDNs externos. Renderiza ecuaciones con MathML nativo,
 * soporta tema Sistema / Claro / Oscuro y mantiene trazabilidad inmutable.
 */

const PAGE_WIDTH = 800;
const PAGE_HEIGHT = 520;
const THEME_STORAGE_KEY = "sdr-theme";
const LANG_STORAGE_KEY = "sdr-lang";

const I18N = {
  es: {
    page_title: "scientific-document-reconstructor — Edición estructural y trazabilidad documental",
    meta_note: "Herramienta de reconstrucción documental · Python CLI + demostración web estática",
    lang_label: "Idioma:",
    theme_label: "Tema:",
    theme_system: "Sistema",
    theme_light: "Claro",
    theme_dark: "Oscuro",
    subtitle: "Reconstrucción estructural de páginas científicas escaneadas, detección de orden de lectura en columnas, incertidumbre explícita y registro inmutable de correcciones.",
    nav_edition: "Edición comparativa",
    nav_provenance: "Aparato de trazabilidad",
    nav_export: "Exportación",
    nav_cli: "CLI Python",
    nav_principles: "Principios",
    nav_source: "Código fuente (GitHub)",
    sample_doc_label: "Documento de muestra:",
    btn_reset: "Restaurar original",
    btn_dl_tex: "Descargar .tex",
    btn_dl_json: "Descargar .json",
    btn_dl_md: "Descargar .md",
    metric_blocks: "Bloques:",
    metric_equations: "Ecuaciones:",
    metric_uncertain: "Inciertos:",
    metric_mean_conf: "Confianza media:",
    facsimile_title: "Facsímil y regiones detectadas",
    toggle_boxes: "Cajas",
    toggle_order: "Orden",
    legend_heading: "Encabezado",
    legend_text: "Texto",
    legend_equation: "Ecuación",
    legend_figure: "Figura",
    honest_note: "Maqueta esquemática por coordenadas del modelo de bloques. La ingesta real de PDF/TIFF se realiza mediante el comando Python <code>sdr reconstruct</code>.",
    transcript_title: "Transcripción en orden canónico",
    transcript_hint: "Clic en un bloque para auditar o corregir",
    provenance_title: "Aparato de revisión y trazabilidad (Provenance)",
    export_title: "Salida generada y exportación",
    tab_json: "JSON (modelo)",
    btn_copy: "Copiar salida",
    btn_copied: "Copiado",
    btn_unavailable: "No disponible",
    btn_dl_active: "Descargar archivo",
    export_note: "La salida refleja en vivo el orden de lectura resuelto y cualquier corrección registrada en el aparato de revisión. Los encabezados, ecuaciones y figuras se exportan desde el mismo modelo de bloques.",
    cli_title: "Uso local con el paquete Python (<code>sdr</code>)",
    cli_p1: "Esta página es una interfaz estática autónoma que ejecuta en el navegador el modelo de bloques, el algoritmo de orden de lectura en columnas y los exportadores en JavaScript sin dependencias externas ni servidores. Para procesar archivos PDF reales en disco con extracción de texto (<code>pdfplumber</code>), OCR (<code>pytesseract</code>), segmentación (<code>opencv</code>) e interfaz local de revisión (<code>FastAPI</code>), se utiliza el paquete Python del repositorio:",
    cli_p2: "Estado conocido de alcance: en la versión actual del motor Python el reconocimiento matemático utiliza la capa de texto embebida del PDF y marca como <code>UNRESOLVED</code> las fórmulas que no pueden recuperarse con confianza, sin recurrir a modelos generativos externos.",
    principles_title: "Principios del modelo documental",
    p1_dt: "1. Un escaneo es una imagen, no una estructura lógica",
    p1_dd: "Un PDF o TIFF digitalizado preserva píxeles, no jerarquía tipográfica. La reconstrucción útil exige separar regiones (encabezados, texto en columnas, ecuaciones, tablas, figuras) y reconstruir el orden de lectura antes de exportar.",
    p2_dt: "2. Incertidumbre explícita frente a sustitución silenciosa",
    p2_dd: "Cuando una palabra o símbolo queda por debajo del umbral de confianza (<code>&lt; 85 %</code> en el motor web) o no puede resolverse, el bloque conserva la marca <code>[UNCERTAIN]</code> vinculada a su caja de coordenadas en lugar de sustituirse por una conjetura no declarada.",
    p3_dt: "3. Provenance por agregado (append-only)",
    p3_dd: "Ninguna corrección humana borra la lectura inicial del reconocedor. Cada cambio agrega una entrada fechada en el historial del bloque (<code>OBSERVED</code> → <code>HUMAN_CORRECTED</code>), preservando la cadena completa de revisión.",
    footer_license: "Obra original dedicada a <strong>Dominio Público — <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener noreferrer\">CC0 1.0 Universal</a></strong> (<a href=\"LICENSE\">LICENSE</a>).",
    footer_legal: "La dedicación CC0 1.0 Universal abarca el código, la documentación, las pruebas y esta interfaz web estática (sin CDNs ni activos de terceros). Las dependencias externas de Python declaradas en <code>pyproject.toml</code> conservan sus licencias originales.",
    col_full: "ancho completo",
    col_left: "col. izquierda",
    col_right: "col. derecha",
    col_n: "col.",
    status_corrected: "CORREGIDO",
    inspector_empty: "Seleccioná un bloque en el facsímil o en la transcripción para inspeccionar su trazabilidad.",
    meta_id: "ID de bloque",
    meta_order: "Orden de lectura",
    meta_type_col: "Tipo / Columna",
    meta_conf: "Confianza",
    meta_state: "Estado",
    edit_eq_label: "Expresión LaTeX del bloque:",
    edit_txt_label: "Texto reconocido del bloque:",
    edit_note_label: "Nota de revisión (opcional):",
    edit_note_placeholder: "Ej.: cotejado contra edición original (Lichtäther)",
    btn_apply_correction: "Registrar corrección",
    prov_history_title: "Historial inmutable de provenance",
    prov_rec_one: "registro",
    prov_rec_many: "registros",
    th_op: "Operación",
    th_time: "Hora",
    th_detail: "Detalle",
    default_correction_note: "Corrección validada por revisor humano",
    feedback_recorded: "Corrección registrada en",
    feedback_restored: "Documento restaurado a su estado inicial.",
    aria_block_prefix: "Bloque",
    aria_conf_word: "confianza",
    aria_pct_word: "por ciento",
    locale: "es-AR"
  },
  en: {
    page_title: "scientific-document-reconstructor — Structural edition and document provenance",
    meta_note: "Document reconstruction tool · Python CLI + static web demo",
    lang_label: "Lang:",
    theme_label: "Theme:",
    theme_system: "System",
    theme_light: "Light",
    theme_dark: "Dark",
    subtitle: "Structural reconstruction of scanned scientific pages, multi-column reading order detection, explicit uncertainty, and append-only correction provenance.",
    nav_edition: "Comparative edition",
    nav_provenance: "Provenance inspector",
    nav_export: "Export",
    nav_cli: "Python CLI",
    nav_principles: "Principles",
    nav_source: "Source code (GitHub)",
    sample_doc_label: "Sample document:",
    btn_reset: "Restore original",
    btn_dl_tex: "Download .tex",
    btn_dl_json: "Download .json",
    btn_dl_md: "Download .md",
    metric_blocks: "Blocks:",
    metric_equations: "Equations:",
    metric_uncertain: "Uncertain:",
    metric_mean_conf: "Mean confidence:",
    facsimile_title: "Facsimile and detected regions",
    toggle_boxes: "Boxes",
    toggle_order: "Order",
    legend_heading: "Heading",
    legend_text: "Text",
    legend_equation: "Equation",
    legend_figure: "Figure",
    honest_note: "Schematic coordinate mockup of the block model. Real PDF/TIFF ingestion is performed via the Python CLI command <code>sdr reconstruct</code>.",
    transcript_title: "Canonical reading-order transcript",
    transcript_hint: "Click a block to inspect or correct",
    provenance_title: "Review and provenance apparatus",
    export_title: "Generated output and export",
    tab_json: "JSON (model)",
    btn_copy: "Copy output",
    btn_copied: "Copied",
    btn_unavailable: "Unavailable",
    btn_dl_active: "Download file",
    export_note: "Output live-reflects the resolved reading order and any correction recorded in the review apparatus. Headings, equations, and figures are exported from the same block model.",
    cli_title: "Local usage with the Python package (<code>sdr</code>)",
    cli_p1: "This page is a self-contained static interface running the block model, column reading-order algorithm, and exporters in browser JavaScript with no external dependencies or servers. To process real PDF files on disk with text extraction (<code>pdfplumber</code>), OCR (<code>pytesseract</code>), segmentation (<code>opencv</code>), and the local review server (<code>FastAPI</code>), use the Python package in this repository:",
    cli_p2: "Known scope status: in the current Python engine release, math recognition reads the embedded PDF text layer and marks unrecoverable formulas as <code>UNRESOLVED</code> without calling external generative models.",
    principles_title: "Document model principles",
    p1_dt: "1. A scan is an image, not a logical structure",
    p1_dd: "A digitized PDF or TIFF preserves pixels, not typographic hierarchy. Useful reconstruction requires separating regions (headings, multi-column text, equations, tables, figures) and recovering reading order before exporting.",
    p2_dt: "2. Explicit uncertainty over silent substitution",
    p2_dd: "When a word or symbol falls below the confidence threshold (<code>&lt; 85%</code> in the web engine) or cannot be resolved, the block retains the <code>[UNCERTAIN]</code> marker bound to its bounding box instead of being silently guessed.",
    p3_dt: "3. Append-only provenance",
    p3_dd: "No human correction erases the recognizer's initial reading. Every change appends a timestamped entry to the block's history (<code>OBSERVED</code> → <code>HUMAN_CORRECTED</code>), preserving the full review trail.",
    footer_license: "Original work dedicated to the <strong>Public Domain — <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener noreferrer\">CC0 1.0 Universal</a></strong> (<a href=\"LICENSE\">LICENSE</a>).",
    footer_legal: "The CC0 1.0 Universal dedication covers the code, documentation, tests, and this static web interface (no CDNs or third-party assets). External Python dependencies declared in <code>pyproject.toml</code> retain their original licenses.",
    col_full: "full width",
    col_left: "left col.",
    col_right: "right col.",
    col_n: "col.",
    status_corrected: "CORRECTED",
    inspector_empty: "Select a block in the facsimile or transcript to inspect its provenance.",
    meta_id: "Block ID",
    meta_order: "Reading order",
    meta_type_col: "Type / Column",
    meta_conf: "Confidence",
    meta_state: "Status",
    edit_eq_label: "Block LaTeX expression:",
    edit_txt_label: "Recognized block text:",
    edit_note_label: "Review note (optional):",
    edit_note_placeholder: "e.g., checked against original edition (Lichtäther)",
    btn_apply_correction: "Record correction",
    prov_history_title: "Immutable provenance history",
    prov_rec_one: "entry",
    prov_rec_many: "entries",
    th_op: "Operation",
    th_time: "Time",
    th_detail: "Detail",
    default_correction_note: "Correction verified by human reviewer",
    feedback_recorded: "Correction recorded on",
    feedback_restored: "Document restored to its initial state.",
    aria_block_prefix: "Block",
    aria_conf_word: "confidence",
    aria_pct_word: "percent",
    locale: "en-US"
  }
};

let currentLang = "es";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.es[key] || key;
}

function getStoredLang() {
  try {
    const val = localStorage.getItem(LANG_STORAGE_KEY);
    if (val === "es" || val === "en") return val;
  } catch (e) {}
  return "es";
}

function applyLang(lang, persist = true) {
  currentLang = lang === "en" ? "en" : "es";
  document.documentElement.setAttribute("lang", currentLang);
  document.title = t("page_title");

  if (persist) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, currentLang);
    } catch (e) {}
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const isSelected = btn.getAttribute("data-lang-choice") === currentLang;
    btn.setAttribute("aria-checked", isSelected ? "true" : "false");
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });
}

function initLangSwitcher() {
  applyLang(getStoredLang(), false);
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-lang-choice");
      applyLang(choice, true);
      lastActionFeedback = "";
      renderAll();
    });
  });
}

const PRESETS = {
  einstein_1905: {
    id: "einstein_1905",
    title: "Zur Elektrodynamik bewegter Körper",
    authors: "A. Einstein (Annalen der Physik, 17, 891–921, 1905)",
    runningHeadLeft: "ANNALEN DER PHYSIK · BAND 17",
    runningHeadRight: "1905 · S. 891",
    paperDate: "1905",
    blocks: [
      {
        id: "b_title",
        type: BlockType.HEADING,
        content: "Zur Elektrodynamik bewegter Körper",
        bbox: [50, 40, 700, 45],
        confidence: 0.99
      },
      {
        id: "b_author",
        type: BlockType.TEXT,
        content: "Von A. Einstein (Bern)",
        bbox: [260, 95, 280, 25],
        confidence: 0.98
      },
      {
        id: "b_sec1",
        type: BlockType.HEADING,
        content: "I. Kinematischer Teil. § 1. Definition der Gleichzeitigkeit",
        bbox: [50, 135, 700, 30],
        confidence: 0.96
      },
      {
        id: "b_text1",
        type: BlockType.TEXT,
        content: "Dass die Elektrodynamik Maxwells — wie dieselbe gegenwärtig aufgefasst zu werden pflegt — in ihrer Anwendung auf bewegte Körper zu Asymmetrien führt, welche den Phänomenen nicht anzuhaften scheinen, ist bekannt.",
        bbox: [50, 180, 340, 130],
        confidence: 0.94
      },
      {
        id: "b_text2",
        type: BlockType.TEXT,
        content: "Beispiele ähnlicher Art, sowie die misslungenen Versuche, eine Bewegung der Erde relativ zum »Licht[UNCERTAIN]« zu konstatieren, führen zu der Vermutung, dass dem Begriffe der absoluten Ruhe nicht nur in der Mechanik, sondern auch in der Elektrodynamik keine Eigenschaften der Erscheinungen entsprechen.",
        bbox: [50, 320, 340, 150],
        confidence: 0.78
      },
      {
        id: "b_sec2",
        type: BlockType.HEADING,
        content: "§ 2. Über die Relativität von Längen und Zeiten",
        bbox: [410, 180, 340, 30],
        confidence: 0.95
      },
      {
        id: "b_text3",
        type: BlockType.TEXT,
        content: "Wir setzen voraus, dass die Gesetze, nach denen sich die Zustände der physikalischen Systeme verändern, unabhängig seien davon, auf welches von zwei relativ zueinander in gleichförmiger Translationsbewegung befindlichen Koordinatensystemen diese Zustandsänderungen bezogen werden.",
        bbox: [410, 220, 340, 120],
        confidence: 0.96
      },
      {
        id: "b_eq1",
        type: BlockType.EQUATION,
        content: "\\tau = \\frac{t - \\frac{v}{c^2} x}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        latex: "\\tau = \\frac{t - \\frac{v}{c^2} x}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        bbox: [410, 355, 340, 50],
        confidence: 0.98
      },
      {
        id: "b_eq2",
        type: BlockType.EQUATION,
        content: "\\xi = \\frac{x - v t}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        latex: "\\xi = \\frac{x - v t}{\\sqrt{1 - \\frac{v^2}{c^2}}}",
        bbox: [410, 415, 340, 45],
        confidence: 0.97
      }
    ]
  },

  shannon_1948: {
    id: "shannon_1948",
    title: "A Mathematical Theory of Communication",
    authors: "C. E. Shannon (The Bell System Technical Journal, Vol. 27, 1948)",
    runningHeadLeft: "THE BELL SYSTEM TECHNICAL JOURNAL",
    runningHeadRight: "JULY 1948 · VOL. 27",
    paperDate: "1948",
    blocks: [
      {
        id: "b_title_s",
        type: BlockType.HEADING,
        content: "A Mathematical Theory of Communication",
        bbox: [50, 40, 700, 45],
        confidence: 0.99
      },
      {
        id: "b_author_s",
        type: BlockType.TEXT,
        content: "By C. E. SHANNON",
        bbox: [300, 95, 200, 25],
        confidence: 0.99
      },
      {
        id: "b_sec_intro",
        type: BlockType.HEADING,
        content: "Introduction",
        bbox: [50, 135, 700, 30],
        confidence: 0.98
      },
      {
        id: "b_text_intro",
        type: BlockType.TEXT,
        content: "The fundamental problem of communication is that of reproducing at one point either exactly or approximately a message selected at another point.",
        bbox: [50, 180, 340, 90],
        confidence: 0.97
      },
      {
        id: "b_sec_entropy",
        type: BlockType.HEADING,
        content: "Part I: Discrete Noiseless Systems. 6. Choice, Uncertainty and Entropy",
        bbox: [50, 280, 340, 45],
        confidence: 0.95
      },
      {
        id: "b_eq_entropy",
        type: BlockType.EQUATION,
        content: "H = - K \\sum_{i=1}^n p_i \\log_2 p_i",
        latex: "H = - K \\sum_{i=1}^n p_i \\log_2 p_i",
        bbox: [50, 335, 340, 55],
        confidence: 0.98
      },
      {
        id: "b_fig_comm",
        type: BlockType.FIGURE,
        content: "Fig. 1 — Schematic diagram of a general communication system (Information Source -> Transmitter -> Channel / Noise -> Receiver -> Destination)",
        bbox: [410, 180, 340, 160],
        confidence: 0.92
      },
      {
        id: "b_eq_capacity",
        type: BlockType.EQUATION,
        content: "C = W \\log_2 \\left(1 + \\frac{S}{N}\\right)",
        latex: "C = W \\log_2 \\left(1 + \\frac{S}{N}\\right)",
        bbox: [410, 355, 340, 55],
        confidence: 0.97
      }
    ]
  }
};

let currentPresetKey = "einstein_1905";
let currentDoc = buildDocFromPreset(currentPresetKey);
let selectedBlockId = pickDefaultBlockId(currentDoc.blocks);
let activeExportFormat = "latex";
let lastActionFeedback = "";

function buildDocFromPreset(key) {
  const src = PRESETS[key];
  const blocks = src.blocks.map(b => new Block({
    ...b,
    bbox: [...b.bbox]
  }));
  LayoutAnalyzer.solveReadingOrder(blocks, PAGE_WIDTH);
  return {
    id: src.id,
    title: src.title,
    authors: src.authors,
    runningHeadLeft: src.runningHeadLeft,
    runningHeadRight: src.runningHeadRight,
    paperDate: src.paperDate,
    blocks
  };
}

function pickDefaultBlockId(blocks) {
  const ordered = LayoutAnalyzer.solveReadingOrder(blocks, PAGE_WIDTH);
  const uncertain = ordered.find(b => b.isUncertain);
  return uncertain ? uncertain.id : (ordered[0] ? ordered[0].id : null);
}

/* =========================================================================
 * Gestión de tema visual: Sistema / Claro / Oscuro (default: Sistema)
 * ========================================================================= */

function getStoredThemePref() {
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "system" || val === "light" || val === "dark") {
      return val;
    }
  } catch (e) {}
  return "system";
}

function resolveTheme(pref) {
  if (pref === "light" || pref === "dark") return pref;
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function applyTheme(pref, persist = true) {
  const valid = (pref === "light" || pref === "dark" || pref === "system") ? pref : "system";
  const effective = resolveTheme(valid);
  document.documentElement.setAttribute("data-theme-pref", valid);
  document.documentElement.setAttribute("data-theme", effective);

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, valid);
    } catch (e) {}
  }

  document.querySelectorAll(".theme-btn").forEach(btn => {
    const isSelected = btn.getAttribute("data-theme-choice") === valid;
    btn.setAttribute("aria-checked", isSelected ? "true" : "false");
  });
}

function initThemeSwitcher() {
  const initialPref = getStoredThemePref();
  applyTheme(initialPref, false);

  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const choice = btn.getAttribute("data-theme-choice");
      applyTheme(choice, true);
    });
  });

  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = () => {
      if (getStoredThemePref() === "system") {
        applyTheme("system", false);
      }
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onMediaChange);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(onMediaChange);
    }
  }
}

/* =========================================================================
 * Conversor liviano LaTeX -> MathML nativo (sin librerías ni CDNs externos)
 * ========================================================================= */

const MATHML_NS = "http://www.w3.org/1998/Math/MathML";

const LATEX_SYMBOLS = {
  alpha: "\u03b1", beta: "\u03b2", gamma: "\u03b3", delta: "\u03b4",
  epsilon: "\u03b5", varepsilon: "\u03b5", zeta: "\u03b6", eta: "\u03b7",
  theta: "\u03b8", iota: "\u03b9", kappa: "\u03ba", lambda: "\u03bb",
  mu: "\u03bc", nu: "\u03bd", xi: "\u03be", pi: "\u03c0", rho: "\u03c1",
  sigma: "\u03c3", tau: "\u03c4", upsilon: "\u03c5", phi: "\u03c6",
  varphi: "\u03c6", chi: "\u03c7", psi: "\u03c8", omega: "\u03c9",
  Gamma: "\u0393", Delta: "\u0394", Theta: "\u0398", Lambda: "\u039b",
  Xi: "\u039e", Pi: "\u03a0", Sigma: "\u03a3", Phi: "\u03a6",
  Psi: "\u03a8", Omega: "\u03a9",
  infty: "\u221e", partial: "\u2202", nabla: "\u2207"
};

const LATEX_OPERATORS = {
  cdot: "\u00b7", times: "\u00d7", pm: "\u00b1", mp: "\u2213",
  leq: "\u2264", le: "\u2264", geq: "\u2265", ge: "\u2265",
  neq: "\u2260", ne: "\u2260", approx: "\u2248", equiv: "\u2261",
  to: "\u2192", rightarrow: "\u2192", leftarrow: "\u2190",
  sum: "\u2211", prod: "\u220f", int: "\u222b"
};

const LATEX_FUNCTIONS = new Set([
  "log", "ln", "sin", "cos", "tan", "exp", "lim", "max", "min", "det", "arg"
]);

function mml(tag, text = null) {
  const el = document.createElementNS(MATHML_NS, tag);
  if (text !== null) el.textContent = text;
  return el;
}

function tokenizeLatex(src) {
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (ch === "\\") {
      let j = i + 1;
      if (j < src.length && /[a-zA-Z]/.test(src[j])) {
        while (j < src.length && /[a-zA-Z]/.test(src[j])) j++;
        tokens.push({ type: "cmd", value: src.slice(i + 1, j) });
      } else if (j < src.length) {
        tokens.push({ type: "cmd", value: src[j] });
        j++;
      }
      i = j;
      continue;
    }
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < src.length && /[0-9.]/.test(src[j])) j++;
      tokens.push({ type: "num", value: src.slice(i, j) });
      i = j;
      continue;
    }
    if (/[a-zA-Z]/.test(ch)) {
      tokens.push({ type: "ident", value: ch });
      i++;
      continue;
    }
    tokens.push({ type: "punct", value: ch });
    i++;
  }
  return tokens;
}

function latexToMathML(latexStr, displayMode = true) {
  const tokens = tokenizeLatex(latexStr || "");
  let pos = 0;

  function peek() {
    return tokens[pos] || null;
  }

  function next() {
    return tokens[pos++] || null;
  }

  function parseGroup() {
    const row = mml("mrow");
    while (pos < tokens.length) {
      const t = peek();
      if (t.type === "punct" && t.value === "}") {
        next();
        break;
      }
      if (t.type === "cmd" && t.value === "right") {
        break;
      }
      const node = parseScriptable();
      if (node) row.appendChild(node);
    }
    return row.childNodes.length === 1 ? row.firstChild : row;
  }

  function parseAtom() {
    const t = next();
    if (!t) return mml("mrow");

    if (t.type === "punct") {
      if (t.value === "{") return parseGroup();
      if (t.value === "-") return mml("mo", "\u2212");
      return mml("mo", t.value);
    }

    if (t.type === "num") {
      return mml("mn", t.value);
    }

    if (t.type === "ident") {
      return mml("mi", t.value);
    }

    if (t.type === "cmd") {
      const name = t.value;
      if (name === "frac") {
        const num = parseAtom();
        const den = parseAtom();
        const frac = mml("mfrac");
        frac.appendChild(num);
        frac.appendChild(den);
        return frac;
      }
      if (name === "sqrt") {
        const body = parseAtom();
        const sq = mml("msqrt");
        sq.appendChild(body);
        return sq;
      }
      if (name === "left") {
        const delimTok = next();
        const openChar = delimTok ? (delimTok.value === "." ? "" : delimTok.value) : "(";
        const inner = mml("mrow");
        if (openChar) {
          const moOpen = mml("mo", openChar);
          moOpen.setAttribute("stretchy", "true");
          inner.appendChild(moOpen);
        }
        while (pos < tokens.length) {
          const p = peek();
          if (p && p.type === "cmd" && p.value === "right") {
            next();
            const closeTok = next();
            const closeChar = closeTok ? (closeTok.value === "." ? "" : closeTok.value) : ")";
            if (closeChar) {
              const moClose = mml("mo", closeChar);
              moClose.setAttribute("stretchy", "true");
              inner.appendChild(moClose);
            }
            break;
          }
          const node = parseScriptable();
          if (node) inner.appendChild(node);
        }
        return inner;
      }
      if (LATEX_FUNCTIONS.has(name)) {
        const fn = mml("mi", name);
        fn.setAttribute("mathvariant", "normal");
        return fn;
      }
      if (LATEX_SYMBOLS[name]) {
        return mml("mi", LATEX_SYMBOLS[name]);
      }
      if (LATEX_OPERATORS[name]) {
        const op = mml("mo", LATEX_OPERATORS[name]);
        if (name === "sum" || name === "prod" || name === "int") {
          op.setAttribute("largeop", "true");
          op.dataset.bigOp = "1";
        }
        return op;
      }
      if (name === "text" || name === "mathrm") {
        const grp = parseAtom();
        return grp;
      }
      if (name === "," || name === ";" || name === " " || name === "quad") {
        const sp = mml("mspace");
        sp.setAttribute("width", name === "quad" ? "1em" : "0.22em");
        return sp;
      }
      return mml("mi", name);
    }

    return mml("mrow");
  }

  function parseScriptable() {
    let base = parseAtom();
    let sub = null;
    let sup = null;

    while (pos < tokens.length) {
      const t = peek();
      if (t && t.type === "punct" && t.value === "_") {
        next();
        sub = parseAtom();
      } else if (t && t.type === "punct" && t.value === "^") {
        next();
        sup = parseAtom();
      } else {
        break;
      }
    }

    const isBigOp = base && base.dataset && base.dataset.bigOp === "1";
    if (sub && sup) {
      const el = mml(isBigOp && displayMode ? "munderover" : "msubsup");
      el.appendChild(base);
      el.appendChild(sub);
      el.appendChild(sup);
      return el;
    }
    if (sub) {
      const el = mml(isBigOp && displayMode ? "munder" : "msub");
      el.appendChild(base);
      el.appendChild(sub);
      return el;
    }
    if (sup) {
      const el = mml(isBigOp && displayMode ? "mover" : "msup");
      el.appendChild(base);
      el.appendChild(sup);
      return el;
    }
    return base;
  }

  const math = mml("math");
  math.setAttribute("display", displayMode ? "block" : "inline");
  const rootRow = mml("mrow");
  while (pos < tokens.length) {
    const node = parseScriptable();
    if (node) rootRow.appendChild(node);
  }
  math.appendChild(rootRow);
  return math;
}

/* =========================================================================
 * Utilidades seguras de texto / formato
 * ========================================================================= */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function columnLabel(col) {
  if (col === 0) return t("col_full");
  if (col === 1) return t("col_left");
  if (col === 2) return t("col_right");
  return `${t("col_n")} ${col}`;
}

function formatTime(isoStr) {
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleTimeString(t("locale"), { hour12: false });
  } catch (e) {
    return isoStr;
  }
}

function createShannonFigureSvg() {
  return `
    <svg viewBox="0 0 320 92" role="img" aria-label="Diagrama esquemático de sistema de comunicación">
      <g fill="none" stroke="currentColor" stroke-width="1.2" font-family="Georgia, serif" font-size="9">
        <rect x="6" y="18" width="54" height="32" />
        <text x="33" y="32" text-anchor="middle" fill="currentColor" stroke="none">Info</text>
        <text x="33" y="43" text-anchor="middle" fill="currentColor" stroke="none">Source</text>

        <line x1="60" y1="34" x2="76" y2="34" />
        <polygon points="76,34 71,31 71,37" fill="currentColor" />

        <rect x="76" y="18" width="56" height="32" />
        <text x="104" y="37" text-anchor="middle" fill="currentColor" stroke="none">Transmitter</text>

        <line x1="132" y1="34" x2="152" y2="34" />
        <polygon points="152,34 147,31 147,37" fill="currentColor" />

        <rect x="152" y="25" width="18" height="18" />
        <line x1="161" y1="62" x2="161" y2="43" />
        <polygon points="161,43 158,48 164,48" fill="currentColor" />
        <rect x="134" y="62" width="54" height="22" />
        <text x="161" y="76" text-anchor="middle" fill="currentColor" stroke="none">Noise</text>

        <line x1="170" y1="34" x2="190" y2="34" />
        <polygon points="190,34 185,31 185,37" fill="currentColor" />

        <rect x="190" y="18" width="52" height="32" />
        <text x="216" y="37" text-anchor="middle" fill="currentColor" stroke="none">Receiver</text>

        <line x1="242" y1="34" x2="258" y2="34" />
        <polygon points="258,34 253,31 253,37" fill="currentColor" />

        <rect x="258" y="18" width="56" height="32" />
        <text x="286" y="37" text-anchor="middle" fill="currentColor" stroke="none">Destination</text>
      </g>
    </svg>
  `;
}

/* =========================================================================
 * Renderizado de vistas
 * ========================================================================= */

function renderAll() {
  const orderedBlocks = LayoutAnalyzer.solveReadingOrder(currentDoc.blocks, PAGE_WIDTH);
  renderSummary(orderedBlocks);
  renderFacsimilePrintLayer(orderedBlocks);
  renderScanOverlay(orderedBlocks);
  renderReconstructedDoc(orderedBlocks);
  renderAuditInspector(orderedBlocks);
  renderExportPreview(orderedBlocks);
}

function renderSummary(orderedBlocks) {
  const citationEl = document.getElementById("doc-citation");
  if (citationEl) {
    citationEl.textContent = `${currentDoc.title} — ${currentDoc.authors}`;
  }

  const totalBlocks = orderedBlocks.length;
  const uncertainCount = orderedBlocks.filter(b => b.isUncertain).length;
  const eqCount = orderedBlocks.filter(b => b.type === BlockType.EQUATION).length;
  const meanConf = totalBlocks > 0
    ? Math.round((orderedBlocks.reduce((acc, b) => acc + b.confidence, 0) / totalBlocks) * 100)
    : 0;

  const elTotal = document.getElementById("stat-total-blocks");
  const elUncertain = document.getElementById("stat-uncertain-blocks");
  const elEq = document.getElementById("stat-equations");
  const elConf = document.getElementById("stat-mean-conf");

  if (elTotal) elTotal.textContent = String(totalBlocks);
  if (elEq) elEq.textContent = String(eqCount);
  if (elUncertain) {
    elUncertain.textContent = String(uncertainCount);
    elUncertain.classList.toggle("metric-alert", uncertainCount > 0);
  }
  if (elConf) elConf.textContent = `${meanConf}\u00a0%`;
}

function renderFacsimilePrintLayer(orderedBlocks) {
  const layer = document.getElementById("facsimile-print-layer");
  if (!layer) return;
  layer.innerHTML = "";

  const header = document.createElement("div");
  header.className = "fac-running-head";
  header.innerHTML = `<span>${escapeHtml(currentDoc.runningHeadLeft)}</span><span>${escapeHtml(currentDoc.runningHeadRight)}</span>`;
  layer.appendChild(header);

  const originalPreset = PRESETS[currentPresetKey];
  const origById = new Map(originalPreset.blocks.map(b => [b.id, b]));

  orderedBlocks.forEach((b, idx) => {
    const orig = origById.get(b.id) || b;
    const [x, y, w, h] = b.bbox;
    const region = document.createElement("div");
    region.style.left = `${(x / PAGE_WIDTH) * 100}%`;
    region.style.top = `${(y / PAGE_HEIGHT) * 100}%`;
    region.style.width = `${(w / PAGE_WIDTH) * 100}%`;
    region.style.height = `${(h / PAGE_HEIGHT) * 100}%`;

    if (idx === 0 && b.type === BlockType.HEADING) {
      region.className = "fac-region fac-region-title";
      region.textContent = orig.content;
    } else if (idx === 1 && b.column === 0) {
      region.className = "fac-region fac-region-author";
      region.textContent = orig.content;
    } else if (b.type === BlockType.HEADING) {
      region.className = "fac-region fac-region-heading";
      region.textContent = orig.content;
    } else if (b.type === BlockType.EQUATION) {
      region.className = "fac-region fac-region-equation";
      region.appendChild(latexToMathML(orig.latex || orig.content, true));
    } else if (b.type === BlockType.FIGURE) {
      region.className = "fac-region fac-region-figure";
      region.innerHTML = `${createShannonFigureSvg()}<div>${escapeHtml(orig.content)}</div>`;
    } else {
      region.className = "fac-region fac-region-text";
      const safe = escapeHtml(orig.content).replace(
        /\[UNCERTAIN\]/g,
        '<span class="fac-smudge">????</span>'
      );
      region.innerHTML = safe;
    }

    layer.appendChild(region);
  });
}

function renderScanOverlay(orderedBlocks) {
  const container = document.getElementById("scan-overlay-container");
  if (!container) return;
  container.innerHTML = "";

  orderedBlocks.forEach(b => {
    const [x, y, w, h] = b.bbox;
    const btn = document.createElement("button");
    btn.type = "button";

    let typeClass = "bbox-text";
    if (b.type === BlockType.HEADING) typeClass = "bbox-heading";
    if (b.type === BlockType.EQUATION) typeClass = "bbox-equation";
    if (b.type === BlockType.TABLE) typeClass = "bbox-table";
    if (b.type === BlockType.FIGURE) typeClass = "bbox-figure";

    const classes = ["bbox-overlay", typeClass];
    if (b.isUncertain) classes.push("is-uncertain");
    if (b.id === selectedBlockId) classes.push("is-selected");
    btn.className = classes.join(" ");

    btn.style.left = `${(x / PAGE_WIDTH) * 100}%`;
    btn.style.top = `${(y / PAGE_HEIGHT) * 100}%`;
    btn.style.width = `${(w / PAGE_WIDTH) * 100}%`;
    btn.style.height = `${(h / PAGE_HEIGHT) * 100}%`;

    const confPct = Math.round(b.confidence * 100);
    btn.title = `#${b.readingOrder} ${b.type} (${confPct} %)`;
    btn.setAttribute("aria-label", `${t("aria_block_prefix")} ${b.readingOrder}, ${b.type}, ${t("aria_conf_word")} ${confPct} ${t("aria_pct_word")}`);
    btn.setAttribute("aria-pressed", b.id === selectedBlockId ? "true" : "false");

    const tag = document.createElement("span");
    tag.className = "bbox-order-tag";
    tag.textContent = String(b.readingOrder);
    btn.appendChild(tag);

    btn.addEventListener("click", () => {
      selectBlock(b.id);
    });

    container.appendChild(btn);
  });
}

function renderReconstructedDoc(orderedBlocks) {
  const container = document.getElementById("reconstructed-content");
  if (!container) return;
  container.innerHTML = "";

  orderedBlocks.forEach((b, idx) => {
    const article = document.createElement("article");
    article.className = `doc-block${b.id === selectedBlockId ? " is-selected" : ""}`;
    article.setAttribute("data-id", b.id);
    article.setAttribute("tabindex", "0");

    const wasCorrected = b.provenance.some(p => p.operation === Operation.HUMAN_CORRECTED);
    let statusClass = "block-status";
    let statusText = `${Math.round(b.confidence * 100)}\u00a0%`;
    if (b.isUncertain) {
      statusClass += " is-uncertain";
      statusText = `[UNCERTAIN · ${Math.round(b.confidence * 100)}\u00a0%]`;
    } else if (wasCorrected) {
      statusClass += " is-corrected";
      statusText = `${t("status_corrected")} · 100\u00a0%`;
    }

    const meta = document.createElement("div");
    meta.className = "block-meta";
    meta.innerHTML = `<span>#${b.readingOrder} · ${escapeHtml(b.type)} · ${escapeHtml(columnLabel(b.column))}</span><span class="${statusClass}">${escapeHtml(statusText)}</span>`;
    article.appendChild(meta);

    if (b.type === BlockType.HEADING) {
      const h = document.createElement("h3");
      h.className = `block-heading${idx === 0 ? " is-doc-title" : ""}`;
      h.textContent = b.content;
      article.appendChild(h);
    } else if (b.type === BlockType.EQUATION) {
      const eqBox = document.createElement("div");
      eqBox.className = "block-equation";
      eqBox.title = `LaTeX: ${b.latex || b.content}`;
      eqBox.appendChild(latexToMathML(b.latex || b.content, true));
      article.appendChild(eqBox);
    } else if (b.type === BlockType.FIGURE) {
      const fig = document.createElement("div");
      fig.className = "block-figure";
      fig.textContent = b.content;
      article.appendChild(fig);
    } else {
      const p = document.createElement("p");
      p.className = "block-paragraph";
      const escaped = escapeHtml(b.content);
      if (b.isUncertain || b.content.includes("[UNCERTAIN]")) {
        p.innerHTML = escaped.replace(
          /\[UNCERTAIN\]/g,
          '<span class="uncertain-token">[UNCERTAIN]</span>'
        );
      } else {
        p.textContent = b.content;
      }
      article.appendChild(p);
    }

    article.addEventListener("click", () => selectBlock(b.id));
    article.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectBlock(b.id);
      }
    });

    container.appendChild(article);
  });
}

function renderAuditInspector(orderedBlocks) {
  const container = document.getElementById("inspector-content");
  if (!container) return;

  const block = orderedBlocks.find(b => b.id === selectedBlockId);
  if (!block) {
    container.innerHTML = `<p class="section-note">${escapeHtml(t("inspector_empty"))}</p>`;
    return;
  }

  const lastOp = block.provenance[block.provenance.length - 1]?.operation || Operation.OBSERVED;
  const statusLabel = block.isUncertain ? "UNCERTAIN" : lastOp;
  const confPct = `${Math.round(block.confidence * 100)}\u00a0%`;
  const bboxStr = `[${block.bbox.join(", ")}]`;
  const isEq = block.type === BlockType.EQUATION;

  const rowsHtml = block.provenance.map((p, i) => `
    <tr>
      <td class="col-nowrap">${i + 1}</td>
      <td class="col-nowrap">${escapeHtml(p.operation)}</td>
      <td class="col-nowrap">${escapeHtml(formatTime(p.timestamp))}</td>
      <td>${escapeHtml(p.notes)}</td>
    </tr>
  `).join("");

  container.innerHTML = `
    <div class="inspector-pane">
      <dl class="meta-dl">
        <div><dt>${escapeHtml(t("meta_id"))}</dt><dd>${escapeHtml(block.id)}</dd></div>
        <div><dt>${escapeHtml(t("meta_order"))}</dt><dd>#${block.readingOrder}</dd></div>
        <div><dt>${escapeHtml(t("meta_type_col"))}</dt><dd>${escapeHtml(block.type)} · ${escapeHtml(columnLabel(block.column))}</dd></div>
        <div><dt>BBox [x, y, w, h]</dt><dd>${escapeHtml(bboxStr)}</dd></div>
        <div><dt>${escapeHtml(t("meta_conf"))}</dt><dd>${escapeHtml(confPct)}</dd></div>
        <div><dt>${escapeHtml(t("meta_state"))}</dt><dd class="${block.isUncertain ? "is-uncertain" : ""}">${escapeHtml(statusLabel)}</dd></div>
      </dl>

      <form id="block-edit-form" class="edit-form">
        <div class="field-group">
          <label for="edit-content-input">${escapeHtml(isEq ? t("edit_eq_label") : t("edit_txt_label"))}</label>
          <textarea id="edit-content-input" rows="4" class="${isEq ? "is-mono" : ""}">${escapeHtml(isEq ? (block.latex || block.content) : block.content)}</textarea>
        </div>

        <div class="field-group">
          <label for="edit-note-input">${escapeHtml(t("edit_note_label"))}</label>
          <input id="edit-note-input" type="text" placeholder="${escapeHtml(t("edit_note_placeholder"))}">
        </div>

        <div class="form-actions">
          <button type="submit" id="apply-correction-btn" class="btn btn-primary">${escapeHtml(t("btn_apply_correction"))}</button>
          <span id="correction-feedback" class="feedback-msg" role="status">${escapeHtml(lastActionFeedback)}</span>
        </div>
      </form>
    </div>

    <div class="inspector-pane">
      <h3 class="subhead">${escapeHtml(t("prov_history_title"))} (${block.provenance.length} ${escapeHtml(block.provenance.length === 1 ? t("prov_rec_one") : t("prov_rec_many"))})</h3>
      <div class="table-scroll">
        <table class="prov-table">
          <thead>
            <tr>
              <th>#</th>
              <th>${escapeHtml(t("th_op"))}</th>
              <th>${escapeHtml(t("th_time"))}</th>
              <th>${escapeHtml(t("th_detail"))}</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const form = document.getElementById("block-edit-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const textEl = document.getElementById("edit-content-input");
      const noteEl = document.getElementById("edit-note-input");
      const newText = textEl ? textEl.value : "";
      const note = (noteEl && noteEl.value.trim())
        ? noteEl.value.trim()
        : t("default_correction_note");

      block.addCorrection(newText, note);
      lastActionFeedback = `${t("feedback_recorded")} ${block.id} (${formatTime(new Date().toISOString())}).`;
      renderAll();
    });
  }
}

function getExportData(format, orderedBlocks) {
  if (format === "json") {
    const payload = {
      id: currentDoc.id,
      title: currentDoc.title,
      authors: currentDoc.authors,
      paperDate: currentDoc.paperDate,
      pageSize: [PAGE_WIDTH, PAGE_HEIGHT],
      blocks: orderedBlocks
    };
    return {
      filename: `${currentDoc.id}_model.json`,
      mime: "application/json",
      content: JSON.stringify(payload, null, 2)
    };
  }
  if (format === "markdown") {
    return {
      filename: `${currentDoc.id}.md`,
      mime: "text/markdown",
      content: Exporter.toMarkdown(currentDoc.title, currentDoc.authors, orderedBlocks)
    };
  }
  return {
    filename: `${currentDoc.id}.tex`,
    mime: "text/x-tex",
    content: Exporter.toLaTeX(currentDoc.title, currentDoc.authors, orderedBlocks)
  };
}

function renderExportPreview(orderedBlocks) {
  const pre = document.getElementById("export-preview");
  if (!pre) return;
  const out = getExportData(activeExportFormat, orderedBlocks);
  pre.textContent = out.content;
}

/* =========================================================================
 * Interacciones y exportación
 * ========================================================================= */

function selectBlock(blockId) {
  selectedBlockId = blockId;
  lastActionFeedback = "";
  renderAll();
}

function downloadFile(filename, mime, content) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function triggerExport(format) {
  const orderedBlocks = LayoutAnalyzer.solveReadingOrder(currentDoc.blocks, PAGE_WIDTH);
  const out = getExportData(format, orderedBlocks);
  downloadFile(out.filename, out.mime, out.content);
}

function initPresetSelector() {
  const sel = document.getElementById("preset-selector");
  if (!sel) return;
  sel.innerHTML = Object.keys(PRESETS).map(k =>
    `<option value="${escapeHtml(k)}">${escapeHtml(PRESETS[k].title)} (${escapeHtml(PRESETS[k].paperDate)})</option>`
  ).join("");
  sel.value = currentPresetKey;

  sel.addEventListener("change", (e) => {
    currentPresetKey = e.target.value;
    currentDoc = buildDocFromPreset(currentPresetKey);
    selectedBlockId = pickDefaultBlockId(currentDoc.blocks);
    lastActionFeedback = "";
    renderAll();
  });
}

function attachEventListeners() {
  document.getElementById("reset-doc-btn")?.addEventListener("click", () => {
    currentDoc = buildDocFromPreset(currentPresetKey);
    selectedBlockId = pickDefaultBlockId(currentDoc.blocks);
    lastActionFeedback = t("feedback_restored");
    renderAll();
  });

  document.getElementById("export-latex-btn")?.addEventListener("click", () => triggerExport("latex"));
  document.getElementById("export-json-btn")?.addEventListener("click", () => triggerExport("json"));
  document.getElementById("export-md-btn")?.addEventListener("click", () => triggerExport("markdown"));
  document.getElementById("download-active-export-btn")?.addEventListener("click", () => triggerExport(activeExportFormat));

  const copyBtn = document.getElementById("copy-export-btn");
  copyBtn?.addEventListener("click", async () => {
    const orderedBlocks = LayoutAnalyzer.solveReadingOrder(currentDoc.blocks, PAGE_WIDTH);
    const out = getExportData(activeExportFormat, orderedBlocks);
    try {
      await navigator.clipboard.writeText(out.content);
      copyBtn.textContent = t("btn_copied");
      setTimeout(() => { copyBtn.textContent = t("btn_copy"); }, 1600);
    } catch (e) {
      copyBtn.textContent = t("btn_unavailable");
      setTimeout(() => { copyBtn.textContent = t("btn_copy"); }, 1600);
    }
  });

  document.querySelectorAll(".format-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeExportFormat = btn.getAttribute("data-format") || "latex";
      document.querySelectorAll(".format-btn").forEach(b => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      const orderedBlocks = LayoutAnalyzer.solveReadingOrder(currentDoc.blocks, PAGE_WIDTH);
      renderExportPreview(orderedBlocks);
    });
  });

  const sheet = document.getElementById("paper-sheet");
  const toggleBoxes = document.getElementById("toggle-boxes");
  const toggleOrder = document.getElementById("toggle-order");

  toggleBoxes?.addEventListener("change", () => {
    sheet?.classList.toggle("hide-boxes", !toggleBoxes.checked);
  });

  toggleOrder?.addEventListener("change", () => {
    sheet?.classList.toggle("hide-order", !toggleOrder.checked);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initLangSwitcher();
  initThemeSwitcher();
  initPresetSelector();
  attachEventListeners();
  renderAll();
});
