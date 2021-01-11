# scientific-document-reconstructor

[Español](#español) · [English](#english)

---

## Español

CLI y biblioteca en Python para extraer bloques de texto, regiones de maquetación y ecuaciones desde archivos PDF hacia LaTeX, JSON o HTML, con una interfaz web local para correcciones manuales.

### Requisitos

- Python 3.9+
- Tesseract OCR (`tesseract-ocr`) para archivos PDF basados en imágenes
- Poppler (`poppler-utils`) para renderizado de PDF

### Instalación

```bash
git clone https://github.com/lorenhey/scientific-document-reconstructor.git
cd scientific-document-reconstructor
pip install -e .
```

### Uso

#### CLI

```bash
# Imprimir metadatos básicos del PDF y cantidad de páginas
sdr inspect input.pdf

# Ejecutar ingesta, detección de layout, OCR de texto y extracción matemática
sdr reconstruct input.pdf

# Verificar cantidad de bloques y regiones sin resolver
sdr validate input.pdf.sdr

# Exportar a latex, json o html
sdr export input.pdf.sdr --format latex

# Iniciar servidor local de revisión (FastAPI)
sdr review input.pdf.sdr --port 8000
```

#### API de Python

```python
from scientific_document_reconstructor import reconstruct

project = reconstruct("input.pdf")
project.export(format="latex", output_dir="output")
```

### Estructura del proyecto

- `scientific_document_reconstructor/core/` — Modelos Pydantic de documento, página y bloque
- `scientific_document_reconstructor/pipeline/` — Ingesta de PDF, heurísticas de layout, extracción de texto/ecuaciones y validación
- `scientific_document_reconstructor/exporters/` — Exportadores a LaTeX, JSON y HTML
- `scientific_document_reconstructor/ui/` — Interfaz local de revisión con FastAPI
- `scientific_document_reconstructor/cli/` — CLI con Typer (`sdr`)
- `tests/` — Pruebas unitarias

### Limitaciones actuales

- El análisis de layout utiliza agrupamiento de palabras con `pdfplumber` cuando existe texto embebido y heurísticas de contornos con OpenCV en caso contrario.
- La extracción matemática lee la capa de texto embebida del PDF en los bloques de ecuaciones detectados; las ecuaciones escaneadas como imagen sin capa de texto se marcan como `UNRESOLVED` para revisión manual.

### Pruebas

```bash
pytest
```

### Licencia

Dominio público bajo [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) ([LICENSE](LICENSE)). Las dependencias de Python de terceros declaradas en `pyproject.toml` conservan sus propias licencias.

---

## English

Python CLI and library to extract text blocks, layout regions, and equations from PDF files into LaTeX, JSON, or HTML, with a local web UI for manual corrections.

### Requirements

- Python 3.9+
- Tesseract OCR (`tesseract-ocr`) for image-based PDFs
- Poppler (`poppler-utils`) for PDF rendering

### Installation

```bash
git clone https://github.com/lorenhey/scientific-document-reconstructor.git
cd scientific-document-reconstructor
pip install -e .
```

### Usage

#### CLI

```bash
# Print basic PDF metadata and page count
sdr inspect input.pdf

# Run ingestion, layout detection, text OCR, and math extraction
sdr reconstruct input.pdf

# Check block counts and unresolved regions
sdr validate input.pdf.sdr

# Export to latex, json or html
sdr export input.pdf.sdr --format latex

# Start local review server (FastAPI)
sdr review input.pdf.sdr --port 8000
```

#### Python API

```python
from scientific_document_reconstructor import reconstruct

project = reconstruct("input.pdf")
project.export(format="latex", output_dir="output")
```

### Project structure

- `scientific_document_reconstructor/core/` — Pydantic document, page, and block models
- `scientific_document_reconstructor/pipeline/` — PDF ingestion, layout heuristics, text/math extraction, and validation
- `scientific_document_reconstructor/exporters/` — LaTeX, JSON, and HTML exporters
- `scientific_document_reconstructor/ui/` — Local FastAPI review interface
- `scientific_document_reconstructor/cli/` — Typer CLI (`sdr`)
- `tests/` — Unit tests

### Current limitations

- Layout analysis uses `pdfplumber` word clustering when embedded text is present and OpenCV contour heuristics otherwise.
- Math extraction reads embedded PDF text for detected equation blocks; scanned image equations without a text layer are marked `UNRESOLVED` for manual review.

### Tests

```bash
pytest
```

### License

Public domain under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) ([LICENSE](LICENSE)). Third-party Python dependencies listed in `pyproject.toml` retain their own licenses.
