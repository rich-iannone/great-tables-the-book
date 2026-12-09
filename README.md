# Creating Effective Display Tables with Great Tables

This is the source of *Creating Effective Display Tables with Great Tables*, a book about making
tables for publication in Python with the [Great Tables](https://github.com/posit-dev/great-tables)
package. It starts with a basic table and works up to formatting, structure, styling, interactive
tables, and output formats. The book is written in [Quarto](https://quarto.org) and built with
Great Tables 1.3.0.

## Contents

The book has 18 chapters in six parts, followed by five appendices.

| Part | Chapters |
|---|---|
| Getting Started | 1. Introduction<br>2. Table components |
| Formatting Data | 3. Formatting numeric values<br>4. Formatting dates, times, and durations<br>5. Formatting text and special values<br>6. Substitution and text transformation |
| Table Structure | 7. Modifying columns<br>8. The stub and row groups<br>9. Summary rows<br>10. Footnotes and source notes |
| Styling and Presentation | 11. Styling the table<br>12. Colorizing with data<br>13. Table options and themes<br>14. Nanoplots |
| Interactive Tables | 15. Interactive tables<br>16. Interactive tables in apps and with large data |
| Output and the Ecosystem | 17. Output formats<br>18. Great Tables in the Python ecosystem |
| Appendices | A. Date and time styles reference<br>B. Units notation reference<br>C. Color palettes reference<br>D. Built-in datasets<br>E. API quick reference |

## Building the book

You need:

- Quarto 1.9 or later. The book was last built with 1.9.37.
- Python 3.10 or later. The book was last built with 3.12.
- Chrome or Chromium, for the images that Chapter 17 saves with `gtsave()`. If neither is
  installed, `nokap install-chrome` downloads a headless Chrome after the steps below.

From the root of the repository, make a virtual environment, install the packages, and register
the environment as a Jupyter kernel named `great-tables-book`:

```bash
python3 -m venv .venv
.venv/bin/pip install "great_tables[extra,widget,gridwell,brand]==1.3.0" \
  polars pandas pyarrow "gt-extras==0.0.8" jupyter
.venv/bin/python -m ipykernel install --user --name great-tables-book
```

Then render the book, or preview it while you edit:

```bash
quarto render
quarto preview
```

The rendered book is written to `docs/`, which isn't tracked.

### The kernel name

Every chapter and appendix that runs Python sets the kernel in its front matter:

```yaml
---
jupyter: great-tables-book
---
```

Quarto 1.9.37 ignores the `jupyter:` setting in `_quarto.yml`. Without the setting in each file,
it starts the first Python kernel it finds, which may have a different version of Great Tables.
So register the kernel under exactly this name, and give any new chapter the same front matter.
When the book renders, Quarto's output should say "Starting great-tables-book kernel".

## Appendix E

Appendix E, the API quick reference, is generated from the installed Great Tables package. Don't
edit `appendix-e-api-reference.qmd` by hand. Re-run the script instead:

```bash
.venv/bin/python scripts/build_api_reference.py
```

The script reads the sections of the package's API reference from its `great-docs.yml` on GitHub,
at the installed version. `--great-docs PATH` reads a local copy of that file instead. The
signatures and summaries come from the installed package's docstrings, except for a few
summaries that the script replaces (`SUMMARIES` in the script). Re-run the script whenever
the book moves to a new version of Great Tables.

## Conventions

These apply to all chapters:

- Use the bundled datasets as Polars DataFrames (`from great_tables import GT, data`, then
  `data.pl.gtcars`). Show Pandas or PyArrow only where they behave differently.
- Keep lines of shown code to 64 characters or fewer, so that code blocks don't scroll sideways.
  Hidden code (`echo: false`) can be longer.
- Don't write data values into the prose unless they've been checked against the datasets of the
  pinned version. A value computed with inline code (`` `{python} expr` ``) stays in step with
  the data.
- Keep the writing plain and direct. End each chapter after the first with a "Putting it all
  together" example, a short summary, and a pointer to the next chapter.

## License

The book is released under the [CC0 1.0 Universal](LICENSE) public domain dedication.
