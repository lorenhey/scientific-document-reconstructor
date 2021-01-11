"""Interfaz de línea de comandos (sdr) para scientific-document-reconstructor. / Command-line interface (sdr) for scientific-document-reconstructor."""

import typer
import os
from typing import Optional
from ..pipeline.manager import PipelineManager
from ..pipeline.ingestion import IngestionPipeline
from ..pipeline.layout import LayoutAnalyzer
from ..pipeline.ocr_text import TextRecognizer
from ..exporters.latex import LatexExporter
from rich.console import Console

app = typer.Typer(help="CLI de Scientific Document Reconstructor / Scientific Document Reconstructor CLI")
console = Console()

@app.command()
def inspect(pdf_path: str):
    """Inspecciona un PDF e imprime metadatos básicos. / Inspects a PDF and prints basic metadata."""
    console.print(f"[bold green]Inspecting {pdf_path}[/bold green]")
    import pdfplumber
    try:
        with pdfplumber.open(pdf_path) as pdf:
            console.print(f"Pages: {len(pdf.pages)}")
            console.print(f"Metadata: {pdf.metadata}")
    except Exception as e:
        console.print(f"[red]Error reading PDF: {e}[/red]")

@app.command()
def reconstruct(pdf_path: str, profile: str = "default", project_dir: Optional[str] = None):
    """Reconstruye un documento a partir de un PDF escaneado. / Reconstructs a document from a PDF scan."""
    if project_dir_ := project_dir:
        out_dir = project_dir_
    else:
        out_dir = pdf_path + ".sdr"
    
    console.print(f"[bold blue]Initializing project at {out_dir}[/bold blue]")
    manager = PipelineManager(out_dir)
    manager.init_from_pdf(pdf_path)
    
    console.print("Extracting pages...")
    ingestion = IngestionPipeline(manager)
    ingestion.process()
    
    console.print("Analyzing layout...")
    layout = LayoutAnalyzer(manager)
    layout.process()
    
    console.print("Recognizing text...")
    ocr = TextRecognizer(manager)
    ocr.process()
    
    console.print("Recognizing math...")
    from ..pipeline.ocr_math import MathRecognizer
    math_ocr = MathRecognizer(manager)
    math_ocr.process()
    
    console.print(f"[bold green]Reconstruction complete. Saved to {out_dir}[/bold green]")

@app.command()
def export(project_dir: str, format: str = "latex"):
    """Exporta un proyecto reconstruido a un formato específico. / Exports a reconstructed project to a specific format."""
    manager = PipelineManager(project_dir)
    manager.load_project()
    
    if format == "latex":
        exporter = LatexExporter(manager)
        out_dir = os.path.join(project_dir, "export")
        exporter.export(out_dir)
        console.print(f"[bold green]Exported LaTeX to {out_dir}[/bold green]")
    elif format == "json":
        from ..exporters.json_exporter import JsonExporter
        exporter = JsonExporter(manager)
        out_dir = os.path.join(project_dir, "export")
        exporter.export(out_dir)
        console.print(f"[bold green]Exported JSON to {out_dir}[/bold green]")
    elif format == "html":
        from ..exporters.html_exporter import HtmlExporter
        exporter = HtmlExporter(manager)
        out_dir = os.path.join(project_dir, "export")
        exporter.export(out_dir)
        console.print(f"[bold green]Exported HTML to {out_dir}[/bold green]")
    else:
        console.print(f"[red]Format {format} not supported yet.[/red]")

@app.command()
def review(project_dir: str, port: int = 8000):
    """Inicia la interfaz web local de revisión humana. / Launch the local human review interface."""
    import uvicorn
    import os
    console.print(f"[bold green]Starting review server on port {port}...[/bold green]")
    os.environ["SDR_PROJECT_DIR"] = project_dir
    uvicorn.run("scientific_document_reconstructor.ui.app:app", host="127.0.0.1", port=port, reload=False)

@app.command()
def validate(project_dir: str):
    """Genera un informe final de validación para un proyecto. / Generates a final validation report for a project."""
    manager = PipelineManager(project_dir)
    manager.load_project()
    from ..pipeline.validation import Validator
    validator = Validator(manager)
    validator.run()

if __name__ == "__main__":
    app()
