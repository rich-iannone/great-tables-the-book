<p align="center">
  <img src="images/readme/hero.png" width="860"
       alt="The Great Tables Book: Building Publication-Quality Tables in Python, by Richard Iannone, with Tabblen, the Great Tables mascot">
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
  <img src="images/readme/layers.png" width="720"
       alt="A table of the world's most populous countries, built in five steps: the data, then structure, formatting, styling, and an interactive version">
</p>

The book's home page builds this table in five steps. It starts with the data as it is, then
adds a title, row groups, and a spanner, then flags, compact numbers, and a small plot for each
country, then colors and bold text, and at the end makes the table interactive. Each step adds
only a few lines of code.

## Tables you'll make

Each chapter ends by putting its methods together in one table. Here are a few of them.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="images/readme/ch12-sun.png"
           alt="A table of the height of the sun through the morning, month by month, colored by the angle">
      <p><b>Where the sun is</b> The height of the sun at 40°N, month by month through the
      morning, with colors that follow the angle and dark cells before sunrise.<br>
      <sub>Chapter 12, Colorizing with data</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="images/readme/ch14-sp500.png"
           alt="A table of seven years of the S&amp;P 500, with small plots of the daily closes, the monthly returns, and the change over each year">
      <p><b>Seven years of the market</b> Seven years of the S&amp;P 500, with three small
      plots in each row: the daily closes, the monthly returns, and the change over the
      year.<br>
      <sub>Chapter 14, Nanoplots</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="images/readme/ch05-schedule.png"
           alt="A conference session schedule with flags, formatted talk titles, icons, buttons, and email links">
      <p><b>A conference session</b> Flags for the speakers' countries, Markdown in the talk
      titles, icons for the talk formats, buttons for the slides, and email links.<br>
      <sub>Chapter 5, Formatting text and special values</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="images/readme/ch11-metro.png"
           alt="A table of the busiest stations of the Paris Métro, with filled rows and bold text">
      <p><b>The Paris Métro</b> The busiest stations of the Paris Métro. The filled rows are
      mainline railway stations, and the stations on line 14 are in bold.<br>
      <sub>Chapter 11, Styling the table</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="images/readme/ch15-interactive.png"
           alt="An interactive table of Ontario's municipalities, with filters and a download button">
      <p><b>Every place in Ontario</b> All of Ontario's municipalities in a table that readers
      can sort, filter by type, status, division, and population, and download.<br>
      <sub>Chapter 15, Interactive tables</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="images/readme/ch18-waterloo.png"
           alt="A report table for one census division, with bars for the populations">
      <p><b>A report for any region</b> One function picks the largest places in a census
      division, and another makes the table, with bars for the populations and a subtitle
      computed from the data.<br>
      <sub>Chapter 18, Great Tables in the Python ecosystem</sub></p>
    </td>
  </tr>
</table>

## What's in the book

The book has 18 chapters in six parts, followed by five appendices for reference.

| Part | What it covers | Chapters |
|---|---|---|
| **Getting Started** | What a display table is, how Great Tables builds one, and the names of its parts | 1. Introduction<br>2. Table components |
| **Formatting Data** | Numbers, currencies, dates, times, durations, and text, and what to show in place of missing and special values | 3. Formatting numeric values<br>4. Formatting dates, times, and durations<br>5. Formatting text and special values<br>6. Substitution and text transformation |
| **Table Structure** | Column labels and spanners, the stub and row groups, summary rows, footnotes, and source notes | 7. Modifying columns<br>8. The stub and row groups<br>9. Summary rows<br>10. Footnotes and source notes |
| **Styling and Presentation** | Fills, fonts, and borders, colors that follow the data, options and themes, and small plots in cells | 11. Styling the table<br>12. Colorizing with data<br>13. Table options and themes<br>14. Nanoplots |
| **Interactive Tables** | Tables that readers can sort, search, and filter, in web pages, notebooks, and apps, and with large data | 15. Interactive tables<br>16. Interactive tables in apps and with large data |
| **Output and the Ecosystem** | Saving tables as HTML, images, PDF, Word, and LaTeX, and using Great Tables with Polars, Pandas, and PyArrow | 17. Output formats<br>18. Great Tables in the Python ecosystem |
| **Appendices** | Reference tables for date and time styles, units, palettes, datasets, and the API | A. Date and time styles reference<br>B. Units notation reference<br>C. Color palettes reference<br>D. Built-in datasets<br>E. API quick reference |

## Who it's for

This book is for Python users who want to make better tables. That includes analysts writing
reports, researchers preparing manuscripts, consultants building client presentations, and
students learning how to present data.

Some familiarity with Python and with Polars or Pandas helps, but the book gives enough
background to get started. Much of it is about the reasoning behind good table design, which
applies whatever your technical background. You can read it from start to finish, or go to the
chapter for the table you're making.

## License

The book is free to read and is released under the [CC0 1.0 Universal](LICENSE) public domain
dedication.
