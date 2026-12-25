# CV sources

The CVs are written here as HTML and rendered to PDF with headless Chromium, so
they can be updated without Word.

```
cv-src/cv-swedish.html   ->  assets/cv-swedish.pdf
cv-src/cv-english.html   ->  assets/cv-english.pdf
cv-src/cv.css            shared styling for both
cv-src/build.mjs         the renderer
```

## Rebuilding

```bash
cd cv-src
node build.mjs            # both
node build.mjs swedish    # just one
```

The build fails if a CV does not come out as exactly two pages, which is the
quickest way to catch an edit that overflows. Fix it by trimming copy or by
adjusting the spacing values at the top of `cv.css`.

## A note on the font

The layout is set in **Georgia**, as the original Word document was. Build
machines rarely have Georgia, so the stack falls back to **Gelasio**, which is
metric-compatible with it — same widths, so the two-page layout holds. An
ordinary serif fallback is not safe here: substituting one pushed the CV to
three pages and made the thesis date collide with its heading.

Install Gelasio where you build:

```bash
curl -sSL -o ~/.local/share/fonts/Gelasio.ttf \
  "https://raw.githubusercontent.com/google/fonts/main/ofl/gelasio/Gelasio%5Bwght%5D.ttf"
curl -sSL -o ~/.local/share/fonts/Gelasio-Italic.ttf \
  "https://raw.githubusercontent.com/google/fonts/main/ofl/gelasio/Gelasio-Italic%5Bwght%5D.ttf"
fc-cache -f
```

## The Word versions

`assets/cv-*.docx` are the original Word documents, still offered for download
on the site. They are edited separately, so any change made here has to be made
there too, or the two will drift apart.
