<p align="center">
  <a href="https://rich-iannone.github.io/great-tables-the-book/"><img src="images/readme/hero.png" width="860"
       alt="The Great Tables Book: Building Publication-Quality Tables in Python, by Richard Iannone, with Tabblen, the Great Tables mascot"></a>
</p>

<p align="center">
  <a href="https://rich-iannone.github.io/great-tables-the-book/"><b>Read the book online</b></a> &nbsp;·&nbsp;
  <a href="https://rich-iannone.github.io/great-tables-the-book/01-introduction.html">Start with Chapter 1</a> &nbsp;·&nbsp;
  <a href="https://rich-iannone.github.io/great-tables-the-book/appendix-e-api-reference.html">API quick reference</a>
</p>

A table is often the last step of an analysis, and the part that readers look at most closely.
This book shows how to make tables for papers, reports, dashboards, and slides in Python with
[Great Tables](https://github.com/posit-dev/great-tables). It starts from a plain DataFrame and
adds one part at a time: titles and labels, formatted numbers and dates, row groups and summary
rows, footnotes, colors and styles, small plots inside cells, and tables that readers can sort
and filter.

The examples use real datasets, and the code for every one of them is shown in full. You can
run each example, change it, and use it with your own data.

## One table, five layers

<p align="center">
  <a href="https://rich-iannone.github.io/great-tables-the-book/#build-a-table-one-layer-at-a-time"><img src="images/readme/layers.png" width="720"
       alt="A table of the world's most populous countries, built in five steps: the data, then structure, formatting, styling, and an interactive version"></a>
</p>

The [book's home page](https://rich-iannone.github.io/great-tables-the-book/#build-a-table-one-layer-at-a-time) builds this table in five steps. It starts with the data as it is, then
adds a title, row groups, and a spanner, then flags, compact numbers, and a small plot for each
country, then colors and bold text, and at the end makes the table interactive. Each step adds
only a few lines of code.

## Tables you'll make

Each chapter ends by putting its methods together in one table. Here are a few of them.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/12-colorizing-with-data.html#putting-it-all-together"><img src="images/readme/ch12-sun.png"
           alt="A table of the height of the sun through the morning, month by month, colored by the angle"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/12-colorizing-with-data.html#putting-it-all-together"><b>Where the sun is</b></a> The height of the sun at 40°N, month by month through the
      morning, with colors that follow the angle and dark cells before sunrise.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/12-colorizing-with-data.html">Chapter 12, Colorizing with data</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/14-nanoplots.html#putting-it-all-together"><img src="images/readme/ch14-sp500.png"
           alt="A table of seven years of the S&amp;P 500, with small plots of the daily closes, the monthly returns, and the change over each year"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/14-nanoplots.html#putting-it-all-together"><b>Seven years of the market</b></a> Seven years of the S&amp;P 500, with three small
      plots in each row: the daily closes, the monthly returns, and the change over the
      year.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/14-nanoplots.html">Chapter 14, Nanoplots</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/05-formatting-text.html#putting-it-all-together"><img src="images/readme/ch05-schedule.png"
           alt="A conference session schedule with flags, formatted talk titles, icons, buttons, and email links"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/05-formatting-text.html#putting-it-all-together"><b>A conference session</b></a> Flags for the speakers' countries, Markdown in the talk
      titles, icons for the talk formats, buttons for the slides, and email links.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/05-formatting-text.html">Chapter 5, Formatting text and special values</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/11-styling.html#putting-it-all-together"><img src="images/readme/ch11-metro.png"
           alt="A table of the busiest stations of the Paris Métro, with filled rows and bold text"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/11-styling.html#putting-it-all-together"><b>The Paris Métro</b></a> The busiest stations of the Paris Métro. The filled rows are
      mainline railway stations, and the stations on line 14 are in bold.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/11-styling.html">Chapter 11, Styling the table</a></sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/15-interactive-tables.html#putting-it-all-together"><img src="images/readme/ch15-interactive.png"
           alt="An interactive table of Ontario's municipalities, with filters and a download button"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/15-interactive-tables.html#putting-it-all-together"><b>Every place in Ontario</b></a> All of Ontario's municipalities in a table that readers
      can sort, filter by type, status, division, and population, and download.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/15-interactive-tables.html">Chapter 15, Interactive tables</a></sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://rich-iannone.github.io/great-tables-the-book/18-python-ecosystem.html#putting-it-all-together"><img src="images/readme/ch18-waterloo.png"
           alt="A report table for one census division, with bars for the populations"></a>
      <p><a href="https://rich-iannone.github.io/great-tables-the-book/18-python-ecosystem.html#putting-it-all-together"><b>A report for any region</b></a> One function picks the largest places in a census
      division, and another makes the table, with bars for the populations and a subtitle
      computed from the data.<br>
      <sub><a href="https://rich-iannone.github.io/great-tables-the-book/18-python-ecosystem.html">Chapter 18, Great Tables in the Python ecosystem</a></sub></p>
    </td>
  </tr>
</table>

## What's in the book

The book has 31 chapters in ten parts, followed by six appendices for reference.

| Part | What it covers | Chapters |
|---|---|---|
| **Getting Started** | What a display table is, how Great Tables builds one, and the names of its parts | 1. [Introduction](https://rich-iannone.github.io/great-tables-the-book/01-introduction.html)<br>2. [Table components](https://rich-iannone.github.io/great-tables-the-book/02-table-components.html) |
| **Formatting Data** | Numbers, currencies, dates, times, durations, and text, and what to show in place of missing and special values | 3. [Formatting numeric values](https://rich-iannone.github.io/great-tables-the-book/03-formatting-numbers.html)<br>4. [Formatting dates, times, and durations](https://rich-iannone.github.io/great-tables-the-book/04-formatting-dates-times.html)<br>5. [Formatting text and special values](https://rich-iannone.github.io/great-tables-the-book/05-formatting-text.html)<br>6. [Substitution and text transformation](https://rich-iannone.github.io/great-tables-the-book/06-substitution-transformation.html) |
| **Table Structure** | Column labels and spanners, the stub and row groups, summary rows, footnotes, and source notes | 7. [Modifying columns](https://rich-iannone.github.io/great-tables-the-book/07-modifying-columns.html)<br>8. [The stub and row groups](https://rich-iannone.github.io/great-tables-the-book/08-stubs-row-groups.html)<br>9. [Summary rows](https://rich-iannone.github.io/great-tables-the-book/09-summary-rows.html)<br>10. [Footnotes and source notes](https://rich-iannone.github.io/great-tables-the-book/10-footnotes-source-notes.html) |
| **Styling and Presentation** | Fills, fonts, and borders, colors that follow the data, options and themes, and small plots in cells | 11. [Styling the table](https://rich-iannone.github.io/great-tables-the-book/11-styling.html)<br>12. [Colorizing with data](https://rich-iannone.github.io/great-tables-the-book/12-colorizing-with-data.html)<br>13. [Table options and themes](https://rich-iannone.github.io/great-tables-the-book/13-options-themes.html)<br>14. [Nanoplots](https://rich-iannone.github.io/great-tables-the-book/14-nanoplots.html) |
| **Interactive Tables** | Tables that readers can sort, search, and filter, in web pages, notebooks, and apps, and with large data | 15. [Interactive tables](https://rich-iannone.github.io/great-tables-the-book/15-interactive-tables.html)<br>16. [Interactive tables in apps and with large data](https://rich-iannone.github.io/great-tables-the-book/16-interactive-apps.html) |
| **Output and the Ecosystem** | Saving tables as HTML, images, PDF, Word, and LaTeX, and using Great Tables with Polars, Pandas, and PyArrow | 17. [Output formats](https://rich-iannone.github.io/great-tables-the-book/17-output-formats.html)<br>18. [Great Tables in the Python ecosystem](https://rich-iannone.github.io/great-tables-the-book/18-python-ecosystem.html) |
| **Designing Tables** | How to decide what a table shows and how it looks, and five tables remade step by step | 19. [Designing a table](https://rich-iannone.github.io/great-tables-the-book/19-designing-tables.html)<br>20. [Table makeovers](https://rich-iannone.github.io/great-tables-the-book/20-table-makeovers.html) |
| **Preparing the Data** | Shaping and cleaning the data in Polars before it becomes a table | 21. [Getting data ready for a table](https://rich-iannone.github.io/great-tables-the-book/21-preparing-data.html) |
| **Case Studies** | Complete tables of the kinds people are asked to make: summary statistics, regression results, an income statement, a ranking, a calendar, measurements, and a data dictionary | 22. [A summary statistics table](https://rich-iannone.github.io/great-tables-the-book/22-summary-statistics.html)<br>23. [A regression table](https://rich-iannone.github.io/great-tables-the-book/23-regression-tables.html)<br>24. [A financial statement](https://rich-iannone.github.io/great-tables-the-book/24-financial-statements.html)<br>25. [A ranked comparison](https://rich-iannone.github.io/great-tables-the-book/25-ranked-comparisons.html)<br>26. [A calendar heat map](https://rich-iannone.github.io/great-tables-the-book/26-calendar-heat-maps.html)<br>27. [Measurements with uncertainties](https://rich-iannone.github.io/great-tables-the-book/27-measurements-uncertainties.html)<br>28. [A data dictionary](https://rich-iannone.github.io/great-tables-the-book/28-data-dictionaries.html) |
| **Workflows** | A house style for many tables, tables in Quarto documents and reports, and accessible tables | 29. [A house style](https://rich-iannone.github.io/great-tables-the-book/29-house-style.html)<br>30. [Tables in Quarto documents and reports](https://rich-iannone.github.io/great-tables-the-book/30-quarto-reports.html)<br>31. [Accessible tables](https://rich-iannone.github.io/great-tables-the-book/31-accessible-tables.html) |
| **Appendices** | Reference tables for date and time styles, units, palettes, datasets, and the API, and a glossary | A. [Date and time styles reference](https://rich-iannone.github.io/great-tables-the-book/appendix-a-datetime-styles.html)<br>B. [Units notation reference](https://rich-iannone.github.io/great-tables-the-book/appendix-b-units-notation.html)<br>C. [Color palettes reference](https://rich-iannone.github.io/great-tables-the-book/appendix-c-color-palettes.html)<br>D. [Built-in datasets](https://rich-iannone.github.io/great-tables-the-book/appendix-d-datasets.html)<br>E. [API quick reference](https://rich-iannone.github.io/great-tables-the-book/appendix-e-api-reference.html)<br>F. [Glossary](https://rich-iannone.github.io/great-tables-the-book/appendix-f-glossary.html) |

## Who it's for

This book is for Python users who want to make better tables. That includes analysts writing
reports, researchers preparing manuscripts, consultants building client presentations, and
students learning how to present data.

Some familiarity with Python and with Polars or Pandas helps, but the book gives enough
background to get started. Much of it is about the reasoning behind good table design, which
applies whatever your technical background. You can read it from start to finish, or go to the
chapter for the table you're making.

## License

The book is [free to read online](https://rich-iannone.github.io/great-tables-the-book/) and is released under the [CC0 1.0 Universal](LICENSE) public domain
dedication.
