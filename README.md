# scientific-document-reconstructor

Sistema de reconstrucción estructural de documentos científicos escaneados en ediciones digitales auditables, con incertidumbre explícita (`[UNCERTAIN]` / `UNRESOLVED`), registro inmutable de *provenance* y exportación a LaTeX, JSON, HTML y Markdown.

Sitio web estático (GitHub Pages): [https://lorenhey.github.io/scientific-document-reconstructor/](https://lorenhey.github.io/scientific-document-reconstructor/)

## Alcance y componentes

El repositorio contiene dos componentes complementarios:

1. **Paquete Python y CLI (`sdr`)**: procesa archivos PDF en disco mediante ingesta (`pdfplumber` / `pdf2image`), análisis de layout (`opencv` + heurísticas), OCR de texto (`pytesseract`), extracción matemática básica sobre capa de texto embebida, validación, exportación (`latex`, `json`, `html`) e interfaz local de revisión (`FastAPI`).
2. **Demostración web estática (`index.html`, `css/style.css`, `js/sdr-engine.js`, `js/app.js`)**: aplicación 100 % autónoma sin frameworks ni CDNs externos. Ejecuta en el navegador el modelo de bloques, la resolución del orden de lectura en columnas, el renderizado matemático mediante MathML nativo, la revisión humana con historial *append-only* de *provenance*, la exportación en vivo a `.tex`, `.json` y `.md`, y selector de tema `Sistema / Claro / Oscuro`.

## Capacidades principales

- **Orden canónico de lectura**: separa encabezados a ancho completo o centrados, columna izquierda, columna derecha y bloques inferiores para evitar el entrelazado de líneas entre columnas.
- **Incertidumbre explícita**: los fragmentos por debajo del umbral de confianza o no resolubles se marcan como `[UNCERTAIN]` (web) o `UNRESOLVED` (Python) vinculados a su caja de coordenadas (`bbox`).
- **Trazabilidad inmutable (*provenance*)**: cada corrección humana se agrega al historial del bloque (`OBSERVED` -> `HUMAN_CORRECTED` / `CORRECTED`) sin sobrescribir la observación inicial.
- **Exportación multiformato**:
  - Web estática: `.tex`, `.json` y `.md` (con vista previa en vivo y descarga).
  - CLI Python: `latex`, `json` y `html`.

## Uso desde Python (CLI)

```bash
pip install -e .

sdr inspect documento.pdf
sdr reconstruct documento.pdf
sdr validate documento.pdf.sdr
sdr export documento.pdf.sdr --format latex   # también: json | html
sdr review documento.pdf.sdr --port 8000
```

## Pruebas

```bash
# Suite del paquete Python
pytest

# Suite del motor JavaScript (requiere Node.js)
node tests/test_sdr_engine.js
```

## Licencia y dominio público

La obra original de este repositorio (código fuente Python y JavaScript, interfaz web estática, pruebas y documentación) se dedica al **Dominio Público — [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)**; el texto legal completo figura en [LICENSE](LICENSE).

Aclaraciones sobre terceros:
- La interfaz web estática no utiliza CDNs, fuentes externas ni bibliotecas de terceros.
- Las dependencias externas de Python declaradas en `pyproject.toml` y `requirements.txt` (como `pydantic`, `opencv-python-headless`, `pdfplumber`, `pytesseract`, `fastapi`, etc.) conservan sus licencias originales.
- Los breves fragmentos bibliográficos históricos usados como datos de demostración en `js/app.js` (A. Einstein, 1905; C. E. Shannon, 1948) se citan con atribución explícita a sus publicaciones originales.
