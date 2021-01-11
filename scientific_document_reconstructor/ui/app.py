"""Interfaz web local de revisión humana (FastAPI) para SDR. / Local FastAPI human review interface for SDR."""

import os
from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from ..pipeline.manager import PipelineManager

app = FastAPI(title="Interfaz de revisión SDR / SDR Review Interface")

# We will inject the project dir at runtime
PROJECT_DIR = os.getenv("SDR_PROJECT_DIR", "")
manager = None

@app.on_event("startup")
def startup_event():
    global manager
    if not PROJECT_DIR or not os.path.exists(PROJECT_DIR):
        raise RuntimeError("SDR_PROJECT_DIR environment variable must be set to a valid project directory.")
    manager = PipelineManager(PROJECT_DIR)
    manager.load_project()
    # Serve pages directory
    app.mount("/pages", StaticFiles(directory=os.path.join(PROJECT_DIR, "pages")), name="pages")

@app.get("/", response_class=HTMLResponse)
def index():
    doc = manager.document
    doc_title = doc.metadata.title or "Documento / Document"
    page_items = "".join(
        f'<div class="page-thumb" data-page-num="{p.page_number}" onclick="loadPage({p.page_number})">Página {p.page_number}</div>'
        for p in doc.pages
    )
    html = f"""
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="utf-8">
        <title>Revisión SDR / SDR Review: {doc_title}</title>
        <style>
            body {{ font-family: sans-serif; margin: 0; display: flex; }}
            #sidebar {{ width: 260px; background: #f0f0f0; padding: 12px; height: 100vh; overflow-y: auto; box-sizing: border-box; }}
            #content {{ flex: 1; padding: 20px; overflow-y: auto; height: 100vh; box-sizing: border-box; }}
            .lang-bar {{ display: flex; gap: 4px; margin-bottom: 12px; }}
            .lang-btn {{ padding: 4px 8px; border: 1px solid #888; background: #fff; cursor: pointer; font-size: 12px; }}
            .lang-btn.active {{ background: #111; color: #fff; border-color: #111; }}
            .page-thumb {{ cursor: pointer; padding: 6px; margin-bottom: 5px; background: #ddd; }}
            .page-thumb:hover {{ background: #ccc; }}
            .block {{ border: 1px solid #999; margin-bottom: 10px; padding: 10px; }}
            .uncertain {{ border-color: red; background: #fff0f0; }}
            .facsimile {{ max-width: 100%; border: 1px solid #ccc; }}
        </style>
    </head>
    <body>
        <div id="sidebar">
            <div class="lang-bar" role="radiogroup" aria-label="Idioma / Language">
                <button type="button" class="lang-btn active" id="btn-es" onclick="setLang('es')">ES</button>
                <button type="button" class="lang-btn" id="btn-en" onclick="setLang('en')">EN</button>
            </div>
            <h3 id="sidebar-title">Páginas</h3>
            {page_items}
        </div>
        <div id="content">
            <h2 id="main-prompt">Seleccione una página para revisar</h2>
            <div id="page-view"></div>
        </div>
        <script>
            const UI_STR = {{
                es: {{ pages: "Páginas", page: "Página", prompt: "Seleccione una página para revisar", blocks: "Bloques" }},
                en: {{ pages: "Pages", page: "Page", prompt: "Select a page to review", blocks: "Blocks" }}
            }};
            let currentLang = "es";
            let currentPageNum = null;

            function setLang(lang) {{
                currentLang = lang === "en" ? "en" : "es";
                document.documentElement.lang = currentLang;
                document.getElementById("btn-es").classList.toggle("active", currentLang === "es");
                document.getElementById("btn-en").classList.toggle("active", currentLang === "en");
                document.getElementById("sidebar-title").textContent = UI_STR[currentLang].pages;
                document.getElementById("main-prompt").textContent = UI_STR[currentLang].prompt;
                document.querySelectorAll(".page-thumb").forEach(el => {{
                    el.textContent = `${{UI_STR[currentLang].page}} ${{el.dataset.pageNum}}`;
                }});
                if (currentPageNum !== null) {{
                    loadPage(currentPageNum);
                }}
            }}

            async function loadPage(pageNum) {{
                currentPageNum = pageNum;
                const res = await fetch(`/api/pages/${{pageNum}}`);
                const page = await res.json();
                const s = UI_STR[currentLang];

                let html = `<h3>${{s.page}} ${{page.page_number}}</h3>`;
                html += `<div style="display: flex; gap: 20px;">`;
                html += `<div style="flex: 1;"><img src="/pages/page_${{String(pageNum).padStart(4, '0')}}.png" class="facsimile" /></div>`;
                html += `<div style="flex: 1;"><h4>${{s.blocks}}</h4>`;

                page.blocks.forEach(b => {{
                    const isUncertain = b.provenance.some(p => p.operation === 'UNRESOLVED');
                    const cls = isUncertain ? "block uncertain" : "block";
                    html += `<div class="${{cls}}">
                        <strong>${{b.type}}</strong><br/>
                        <textarea style="width:100%; height:80px;" onchange="updateBlock('${{b.id}}', this.value)">${{b.content || ''}}</textarea>
                    </div>`;
                }});

                html += `</div></div>`;
                document.getElementById('page-view').innerHTML = html;
            }}

            async function updateBlock(blockId, newContent) {{
                await fetch(`/api/blocks/${{blockId}}`, {{
                    method: 'PUT',
                    headers: {{'Content-Type': 'application/json'}},
                    body: JSON.stringify({{content: newContent}})
                }});
            }}
        </script>
    </body>
    </html>
    """
    return html

@app.get("/api/pages/{page_num}")
def get_page(page_num: int):
    for page in manager.document.pages:
        if page.page_number == page_num:
            return page
    raise HTTPException(status_code=404, detail="Page not found")

class BlockUpdate(BaseModel):
    content: str

@app.put("/api/blocks/{block_id}")
def update_block(block_id: str, update: BlockUpdate):
    block = manager.document.get_block_by_id(block_id)
    if not block:
        raise HTTPException(status_code=404, detail="Block not found")

    # Audit trail
    block.add_provenance(
        operation="CORRECTED",
        agent="human",
        previous_value=block.content
    )
    block.content = update.content
    manager.save_project()
    return {"status": "ok"}
