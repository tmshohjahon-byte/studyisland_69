from __future__ import annotations

import io
import os
import shutil
from pathlib import Path
from typing import Any

from . import config


class DocumentError(Exception):
    def __init__(self, message: str, status_code: int = 400):
        super().__init__(message)
        self.message = message
        self.status_code = status_code


def configure_ocr() -> None:
    if not shutil.which(config.TESSERACT_CMD):
        raise DocumentError("Tesseract OCR is not available on this machine. Set TESSERACT_CMD to the tesseract program.", 503)
    os.environ["TESSDATA_PREFIX"] = config.TESSDATA_PREFIX
    lib_dir = str(config.TESSERACT_DIR / "usr" / "lib" / "x86_64-linux-gnu")
    if Path(lib_dir).is_dir():
        current = os.environ.get("LD_LIBRARY_PATH", "")
        if lib_dir not in current.split(":"):
            os.environ["LD_LIBRARY_PATH"] = f"{lib_dir}:{current}" if current else lib_dir


def _looks_like(ext: str, data: bytes) -> bool:
    if ext == ".pdf":
        return data[:5] == b"%PDF-"
    if ext == ".docx":
        return data[:2] == b"PK"
    if ext in (".jpg", ".jpeg"):
        return data[:3] == b"\xff\xd8\xff"
    if ext == ".png":
        return data[:8] == b"\x89PNG\r\n\x1a\n"
    return False


def _ocr_image(image: Any) -> str:
    import pytesseract

    configure_ocr()
    pytesseract.pytesseract.tesseract_cmd = config.TESSERACT_CMD
    env_lib = str(config.TESSERACT_DIR / "usr" / "lib" / "x86_64-linux-gnu")
    if Path(env_lib).is_dir() and env_lib not in os.environ.get("LD_LIBRARY_PATH", "").split(":"):
        os.environ["LD_LIBRARY_PATH"] = f"{env_lib}:{os.environ.get('LD_LIBRARY_PATH', '')}".strip(":")
    try:
        return pytesseract.image_to_string(image, lang="eng", config="--psm 6")
    except Exception as exc:  # OCR tools fail differently depending on the system library.
        raise DocumentError(f"OCR could not read the image: {exc}", 422) from exc


def _extract_pdf(data: bytes) -> dict[str, Any]:
    try:
        import fitz
    except Exception as exc:
        raise DocumentError("PyMuPDF is not installed in the backend environment.", 503) from exc
    try:
        doc = fitz.open(stream=data, filetype="pdf")
    except Exception as exc:
        raise DocumentError("The PDF could not be opened. It may be damaged or password protected.", 422) from exc
    try:
        if doc.needs_pass:
            raise DocumentError("The PDF is password protected. Remove the password and upload it again.", 422)
        page_count = doc.page_count
        if page_count == 0:
            raise DocumentError("The PDF has no pages.", 422)
        if page_count > 30:
            raise DocumentError("The PDF has more than 30 pages. Upload a shorter file.", 422)
        pages: list[str] = []
        warnings: list[str] = []
        ocr_pages = 0
        for number in range(page_count):
            page = doc.load_page(number)
            text = page.get_text("text").strip()
            if not text and ocr_pages < 10:
                pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2), alpha=False)
                from PIL import Image

                image = Image.open(io.BytesIO(pixmap.tobytes("png")))
                text = _ocr_image(image).strip()
                ocr_pages += 1
                warnings.append(f"Page {number + 1} had no selectable text, so OCR was used.")
            if text:
                pages.append(text)
        full_text = "\n\n".join(pages).strip()
        if not full_text:
            warnings.append("No text was found in this PDF. It may be a scanned image or an empty file.")
        return {"kind": "pdf", "pages": page_count, "text": full_text, "warnings": warnings}
    finally:
        doc.close()


def _extract_docx(data: bytes) -> dict[str, Any]:
    try:
        import docx
    except Exception as exc:
        raise DocumentError("python-docx is not installed in the backend environment.", 503) from exc
    try:
        document = docx.Document(io.BytesIO(data))
    except Exception as exc:
        raise DocumentError("The DOCX file could not be opened. It may be damaged or not a Word document.", 422) from exc
    lines: list[str] = []
    for paragraph in document.paragraphs:
        text = paragraph.text.strip()
        if text:
            lines.append(text)
    for table in document.tables:
        for row in table.rows:
            cells = [cell.text.strip() for cell in row.cells]
            if any(cells):
                lines.append(" | ".join(cells))
    if len(lines) > 2000:
        raise DocumentError("The DOCX file is too large to process. Upload a shorter document.", 422)
    full_text = "\n".join(lines).strip()
    warnings: list[str] = []
    if not full_text:
        warnings.append("No text was found in this DOCX file.")
    return {"kind": "docx", "pages": None, "text": full_text, "warnings": warnings}


def _extract_image(data: bytes) -> dict[str, Any]:
    try:
        from PIL import Image
    except Exception as exc:
        raise DocumentError("Pillow is not installed in the backend environment.", 503) from exc
    try:
        image = Image.open(io.BytesIO(data))
        image.verify()
        image = Image.open(io.BytesIO(data))
    except Exception as exc:
        raise DocumentError("The image could not be opened. Upload a valid JPG or PNG file.", 422) from exc
    if image.width * image.height > 40_000_000:
        raise DocumentError("The image is too large. Use an image below 40 megapixels.", 422)
    if image.mode not in ("RGB", "L"):
        image = image.convert("RGB")
    text = _ocr_image(image).strip()
    warnings: list[str] = [
        "OCR reads letters from the image. Check spelling, line breaks, missing words and layout before you use the text."
    ]
    if not text:
        warnings.append("OCR did not find any text in this image.")
    return {"kind": "image", "pages": None, "text": text, "warnings": warnings}


def extract_document(file_name: str, data: bytes) -> dict[str, Any]:
    """Deterministically extracts text from a PDF, DOCX, JPG or PNG file."""
    safe_name = Path(file_name or "upload").name
    ext = Path(safe_name).suffix.lower()
    if ext not in config.ALLOWED_EXTENSIONS:
        raise DocumentError("Only PDF, DOCX, JPG, JPEG and PNG files are supported.", 415)
    if len(data) == 0:
        raise DocumentError("The file is empty.", 400)
    if len(data) > config.MAX_UPLOAD_BYTES:
        raise DocumentError("The file is larger than 10 MB.", 413)
    if not _looks_like(ext, data):
        raise DocumentError("The file content does not match its file extension.", 400)
    if ext == ".pdf":
        result = _extract_pdf(data)
    elif ext == ".docx":
        result = _extract_docx(data)
    else:
        result = _extract_image(data)
    result.update({"file_name": safe_name, "size": len(data)})
    return result
