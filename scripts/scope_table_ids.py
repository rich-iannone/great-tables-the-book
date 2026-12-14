"""Make the element ids of each table on a rendered page unique to that table.

A table made without `GT(id=)` has a random id for its CSS, but the ids of its title, subtitle,
column labels, spanners, row groups, and stub cells have no prefix (`id="title"`, `id="stub-1"`).
On a page with several tables they repeat, so a later table's `aria-labelledby` and its cells'
`headers` point to the first table's elements, and a screen reader names it and reads its cells
with the wrong labels (BUGS #627 in Great Tables). This script prefixes those ids, and every
reference to them, with the table's random id, which is what `GT(id=)` does. For an interactive
table it also updates the spec that names the header of each column and spanner. Tables that
already have prefixed ids are left alone, and so is everything outside the tables.

It runs after each render (`post-render` in `_quarto.yml`) on the pages Quarto lists in
`QUARTO_PROJECT_OUTPUT_FILES`. It can also be run by hand on rendered pages:

    python scripts/scope_table_ids.py docs/*.html

It needs only the standard library, so any Python 3.9+ can run it.
"""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

# The start of a table: the div with the table's id, the table's CSS, and the `<table>` tag
TABLE_START = re.compile(
    r'<div id="(?P<id>[^"]+)"[^>]*>\s*(?:<style>.*?</style>\s*)?'
    r'(?P<table><table\b[^>]*\bclass="gt_table\b)',
    re.DOTALL,
)

TABLE_TAG = re.compile(r"<(/?)table\b[^>]*>")

# An HTML tag and its attributes (values with `>` in them are quoted, so they're skipped over)
TAG = re.compile(
    r"<[a-zA-Z][\w:-]*"
    r"(?:\s+[^\s=>/\"']+(?:\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>\"']+))?)*"
    r"\s*/?>"
)
ATTR = re.compile(r'(\s)([\w:-]+)="([^"]*)"')

# Attributes whose value is a list of ids
ID_LISTS = {"headers", "aria-labelledby", "aria-describedby", "aria-controls", "aria-owns", "for"}

URL_REF = re.compile(r"url\(#([^)]+)\)")

# An interactive table's data follows its table, before the `</gt-table>` that closes both: the
# rows that aren't on its first page, if it has many, and its spec
GTI_JSON = re.compile(
    r'<script type="application/json" data-gti-(rows|spec)(?:="")?>(.*?)</script>', re.DOTALL
)


def scope_ids(page: str) -> tuple[str, int]:
    """Prefix the ids of each table on a page. Returns the page and the number of tables changed."""

    out: list[str] = []
    done = 0
    pos = 0
    for start in TABLE_START.finditer(page):
        if start.start() < pos:
            # A table inside one that's already been handled
            continue
        table_id = start.group("id")
        table_start = start.start("table")
        table_end = _table_end(page, table_start)
        table = page[table_start:table_end]

        # An interactive table's off-page rows and spec
        scripts = []
        gt_table_end = page.find("</gt-table>", table_end)
        last_open = page.rfind("<gt-table", 0, table_start)
        if gt_table_end != -1 and last_open > page.rfind("</gt-table>", 0, table_start):
            scripts = list(GTI_JSON.finditer(page, table_end, gt_table_end))
        rows = [json.loads(m.group(2)) if m.group(1) == "rows" else None for m in scripts]

        ids = _ids(table)
        for payload in filter(None, rows):
            ids.update(x for s in _strings(payload) for x in _ids(s))
        # (A row's key, in the off-page rows' tags)
        ids.discard("\0")
        prefix = f"{table_id}-"
        if not ids or all(x.startswith(prefix) for x in ids):
            continue
        new_ids = {x: f"{prefix}{x}" for x in ids}

        out.append(page[pos:table_start])
        out.append(_rewrite_html(table, new_ids))
        pos = table_end
        for m, payload in zip(scripts, rows):
            out.append(page[pos : m.start(2)])
            if payload is None:
                out.append(_script_json(_rewrite_spec(json.loads(m.group(2)), new_ids)))
            else:
                out.append(_script_json(_rewrite_rows(payload, new_ids, prefix)))
            pos = m.end(2)
        done += 1

    out.append(page[pos:])
    return "".join(out), done


def _ids(html: str) -> set[str]:
    """The ids of the elements in some HTML."""
    attrs = (m.groups() for tag in TAG.finditer(html) for m in ATTR.finditer(tag.group()))
    return {value for _, name, value in attrs if name == "id"}


def _strings(value: object):
    """The strings in a JSON value."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for x in value.values():
            yield from _strings(x)
    elif isinstance(value, list):
        for x in value:
            yield from _strings(x)


def _rewrite_html(html: str, new_ids: dict[str, str]) -> str:
    return TAG.sub(lambda tag: _rewrite_tag(tag.group(), new_ids), html)


def _table_end(page: str, table_start: int) -> int:
    """The end of the `</table>` that closes the table starting at `table_start`."""
    depth = 0
    for tag in TABLE_TAG.finditer(page, table_start):
        depth += -1 if tag.group(1) else 1
        if depth == 0:
            return tag.end()
    raise ValueError(f"A table at offset {table_start} has no end")


def _rewrite_tag(tag: str, new_ids: dict[str, str]) -> str:
    def rewrite(m: re.Match[str]) -> str:
        space, name, value = m.groups()
        if name == "id":
            value = new_ids.get(value, value)
        elif name in ID_LISTS:
            value = " ".join(new_ids.get(x, x) for x in value.split())
        elif name in ("href", "xlink:href") and value.startswith("#"):
            value = "#" + new_ids.get(value[1:], value[1:])
        elif "url(#" in value:
            # A nanoplot's fill pattern or gradient
            value = URL_REF.sub(lambda u: f"url(#{new_ids.get(u.group(1), u.group(1))})", value)
        return f'{space}{name}="{value}"'

    return ATTR.sub(rewrite, tag)


def _rewrite_spec(spec: dict, new_ids: dict[str, str]) -> dict:
    """A spec with the new ids of the column and spanner labels."""
    for item in [*spec.get("columns", []), *spec.get("spanners", [])]:
        if isinstance(item.get("header"), str):
            item["header"] = new_ids.get(item["header"], item["header"])
    return spec


def _rewrite_rows(value: object, new_ids: dict[str, str], prefix: str) -> object:
    """Off-page rows with the new ids in their HTML. Each row's key is the id of its row label in
    the stub, which goes where a cell's tag has `\\u0000`, so it gets the prefix too."""
    if isinstance(value, str):
        return _rewrite_html(value, new_ids) if "<" in value else value
    if isinstance(value, list):
        return [_rewrite_rows(x, new_ids, prefix) for x in value]
    if not isinstance(value, dict):
        return value
    out = {}
    for name, x in value.items():
        if name == "key" and isinstance(x, dict) and "prefix" in x:
            x = {**x, "prefix": prefix + x["prefix"]}
        elif name == "key" and isinstance(x, dict) and "v" in x:
            x = {**x, "v": [None if k is None else prefix + k for k in x["v"]]}
        else:
            x = _rewrite_rows(x, new_ids, prefix)
        out[name] = x
    return out


def _script_json(value: object) -> str:
    """JSON for a `<script>` element, as Great Tables writes it."""
    text = json.dumps(value, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    return text.replace("<", "\\u003c").replace(">", "\\u003e").replace("&", "\\u0026")


def main(paths: list[str]) -> None:
    if not paths:
        output_dir = Path(os.environ.get("QUARTO_PROJECT_OUTPUT_DIR", "docs"))
        listed = os.environ.get("QUARTO_PROJECT_OUTPUT_FILES", "").splitlines()
        paths = [p for p in listed if p.endswith(".html")]
        paths = paths or [str(p) for p in output_dir.glob("*.html")]

    total = 0
    for path in map(Path, paths):
        page = path.read_text(encoding="utf-8")
        new_page, n = scope_ids(page)
        if n:
            path.write_text(new_page, encoding="utf-8")
            total += n
    print(f"scope_table_ids.py: prefixed the ids of {total} tables in {len(paths)} pages")


if __name__ == "__main__":
    main(sys.argv[1:])
