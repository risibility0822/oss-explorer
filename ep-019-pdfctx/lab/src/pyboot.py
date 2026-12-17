# Runs inside Pyodide before pdfctx is imported: install the pypdfium2 stand-in and a tiny PIL stub
# (pdfctx imports PIL only for OCR, which the browser prototype does not do).
import sys, types
import shim_pypdfium2 as _shim
sys.modules["pypdfium2"] = _shim
sys.modules["pypdfium2.raw"] = _shim.raw
_pil = types.ModuleType("PIL"); _img = types.ModuleType("PIL.Image")
class _Image:  # only referenced in type hints
    pass
_img.Image = _Image; _pil.Image = _img
sys.modules.setdefault("PIL", _pil); sys.modules.setdefault("PIL.Image", _img)
