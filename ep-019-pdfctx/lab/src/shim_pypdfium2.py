"""A stand-in for pypdfium2 in the browser: the same calls pdfctx makes, answered from what PDFium (WASM)
extracted in JavaScript (extract.js). Only the parts pdfctx's PDF parser touches are implemented."""
import json

_DOCS = {}  # path -> extracted dict


def register(path, data):
    """data: the dict extract.js returns (typed arrays arrive as memoryviews), or its JSON text."""
    if isinstance(data, str):
        data = json.loads(data)
    elif hasattr(data, "to_py"):
        data = data.to_py()
    _DOCS[str(path)] = data


class PdfiumError(RuntimeError):
    pass


_ERR = {1: "Unknown error", 2: "Failed to load file", 3: "Data format error", 4: "Incorrect password error",
        5: "Unsupported security scheme", 6: "Page not found"}


class _TextPage:
    def __init__(self, pg):
        self.pg = pg
        self.raw = self

    def count_chars(self):
        return len(self.pg["code"])

    def get_charbox(self, i, loose=False):
        b = self.pg["box"][4 * i: 4 * i + 4]
        if b[0] is None or b[0] != b[0]:
            raise PdfiumError("Failed to get charbox.")
        return tuple(b)

    def close(self):
        pass


class _Page:
    def __init__(self, pg):
        self.pg = pg

    def get_width(self):
        return self.pg["w"]

    def get_height(self):
        return self.pg["h"]

    def get_size(self):
        return self.pg["w"], self.pg["h"]

    def get_textpage(self):
        return _TextPage(self.pg)

    def close(self):
        pass

    def render(self, *a, **k):
        raise PdfiumError("rendering is not available in the browser prototype")


class _Dest:
    def __init__(self, i):
        self.i = i

    def get_index(self):
        return None if self.i < 0 else self.i


class _Bookmark:
    def __init__(self, level, title, idx):
        self.level, self.title, self.idx = level, title, idx

    def get_title(self):
        return self.title

    def get_dest(self):
        return _Dest(self.idx) if self.idx is not None else None


class PdfDocument:
    def __init__(self, path, *a, **k):
        d = _DOCS.get(str(path))
        if d is None:
            raise PdfiumError("Failed to load document (not extracted)")
        if "error" in d:
            raise PdfiumError(f"Failed to load document (PDFium: {_ERR.get(d['error'], d['error'])}).")
        self.d = d

    def __len__(self):
        return len(self.d["pages"])

    def __getitem__(self, i):
        return _Page(self.d["pages"][i])

    def get_toc(self, max_depth=15):
        for level, title, idx in self.d["toc"]:
            # extract.js stores -1 when the bookmark has no destination (pypdfium2: get_dest() is None)
            yield _Bookmark(level, title, idx if idx >= 0 else -1)

    def get_metadata_dict(self, skip_empty=False):
        return {"Title": self.d.get("title", "")}

    def close(self):
        pass


class _Raw:
    @staticmethod
    def FPDFText_GetUnicode(tp, i):
        return tp.pg["code"][i]

    @staticmethod
    def FPDFText_GetFontWeight(tp, i):
        return tp.pg["weight"][i]

    @staticmethod
    def FPDFText_GetFontInfo(tp, i, buf, buflen, flags):
        k = tp.pg["font"][i]
        name = tp.pg["fonts"][k].encode("utf-8") if k >= 0 else b""
        if len(name) + 1 <= buflen:  # PDFium writes only when the buffer is big enough
            buf.value = name
        return len(name) + 1


raw = _Raw()
