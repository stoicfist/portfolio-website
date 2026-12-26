# Personal Portfolio Website

Welcome to my personal portfolio website.

This project showcases my work, technical skills, certifications, and personal projects. The website serves as a central place where I document my journey as a software developer and continuously improve both the content and the implementation.

## Tech Stack

- HTML5
- CSS3 (Grid Layout)
- Amazon S3 (Static Website Hosting)
- Amazon CloudFront (CDN)

## Features

- Responsive design
- Grid-based layout
- Fast global content delivery via CloudFront
- Lightweight static architecture
- Optimized for desktop and mobile devices

## Purpose

The goal of this project is to provide a clean, fast, and maintainable portfolio while demonstrating practical experience with frontend development and AWS cloud deployment.

The website is continuously updated as I complete new projects, competitions, and certifications.


## Project Structure

```text
.
├── index.html          # Portfolio and minimal Services dialog shell
├── services.html       # Lazily fetched Services content fragment
├── styles.css          # Shared portfolio styles
├── services.css        # Services overlay styles
├── js/
│   ├── fireworks.js
│   └── services.js     # Loading, dialog lifecycle and URL synchronization
├── image/
├── favicon.ico
├── favicon.png
└── README.md
```

## Services development and publishing

Run `python3 -m http.server 8000` from the repository root and visit
`http://localhost:8000/#services`. Fetch requires HTTP; opening `index.html`
through `file://` is unsupported. The fragment is requested on first opening,
retained in the DOM for subsequent openings, and can be retried after an error.
Concurrent openings share one pending request.

Publish `services.html` at the same level as `index.html`, alongside both CSS
files and the `js/` directory, using the existing static-site upload process.
Serve it as `text/html`. Include it in any CloudFront invalidation when changing
Services content. No deployment script or infrastructure configuration is tracked
in this repository; an external upload allowlist must include this new file.


## Note

The current project structure is still a work in progress and could be organized more cleanly. As the portfolio continues to grow, I plan to refactor the directory structure to improve maintainability and scalability.

For now, I'm prioritizing new features and content over restructuring the project.


## Live Website

<details>
  <summary><strong>Click to view website</strong></summary>

<br>

🔗 [Open Portfolio Website](https://www.peterngo.ch/)

</details>

## Author

<table>
  <tr>
    <td>
      <h3>Peter Ngo</h3>
      <p>Software Developer from Switzerland 🇨🇭</p>
    </td>
    <td>
      <p>🟢 <a href="https://www.linkedin.com/in/ngoc-son-peter-ngo/">LinkedIn</a></p>
    </td>
  </tr>
</table>

---

⭐ If you like this project, feel free to leave a star!

Services cards use native `details` elements. Processing and workflow choices use
native radio groups with CSS-selected descriptions. Edit service descriptions in
`services.html`. Starting prices are configured independently for CHF and EUR in
`startingPrices` in `js/services.js`; keep the initial CHF markup in `services.html`
in sync when changing CHF prices. Confirmed prices are CHF 19/39/49/59 and
EUR 22/45/55/69 for typesetting, conversion, templates and setup respectively.

CHF is the default. Both native currency selectors update service prices,
calculator labels, validation text and milestone totals together. The illustrative
numeric amount is retained when changing currency; no exchange-rate conversion,
live rate lookup, storage or transmission is performed. Percentages remain
centrally configured as 30/40/30, with the final milestone taking the rounding
remainder. Pricing initializes once after the Services fragment loads.

Cash, CHF/EUR bank transfers and international PayPal payments are informational
payment methods only. Details are provided with the individual quote; there is no
checkout, payment integration or additional backend.

## Word-to-LaTeX document showcase

The demonstration uses metadata-sanitized copies of the supplied PDFs, with neutral public filenames:

```text
assets/showcases/iot-sensor-monitoring/
├── original.pdf
├── converted.pdf
├── main.tex
└── previews/
    ├── original-01.webp
    ├── original-02.webp
    ├── original-03.webp
    ├── converted-01.webp
    ├── converted-02.webp
    └── converted-03.webp
```

Both PDFs contain three A4 pages. The original is a Word-document export produced
by LibreOffice; the converted PDF was produced by pdfTeX. The DOCX is not published.
Preview images preserve the full page and white background, with a 1800px long
edge and WebP quality 88. To regenerate with installed Poppler and cwebp:

```sh
for version in original converted; do
  for page in 1 2 3; do
    pdftoppm -f "$page" -l "$page" -singlefile -scale-to 1800 -png \
      "assets/showcases/iot-sensor-monitoring/$version.pdf" "/tmp/showcase-$version-$page"
    cwebp -q 88 "/tmp/showcase-$version-$page.png" \
      -o "assets/showcases/iot-sensor-monitoring/previews/$version-0$page.webp"
  done
done
```

`js/showcases.js` is imported after the Services fragment loads. It manages
synchronized pages, native enlarged dialogs, and source loading/copying. Source
text is fetched only on first expansion and inserted with `textContent`. Additional
showcases can use their own `data-showcase` asset folder and `data-pages` count;
use unique radio group names and accessible labels for each example.

Include the entire asset directory and `js/showcases.js` in the existing static
upload process. Serve PDFs as `application/pdf`, WebP as `image/webp`, source as
UTF-8 text, and the JavaScript module with a JavaScript MIME type. Invalidate
changed assets and Services resources in CloudFront when publishing. Clipboard
copy requires a secure context (HTTPS or localhost) and browser permission; a
manual selection/download fallback is displayed when access fails.

Privacy audit: both public PDFs have been fully rewritten with qpdf after removing
Info dictionaries, XMP references, original document IDs and the original document
checksum. No incremental revision chain remains. All six pages render identically
to the originals at a 1800px long edge; extracted text and embedded font bytes match.
The source remains byte-identical. Unmodified originals remain in Downloads,
outside this repository. See `SHOWCASE_PRIVACY_AUDIT.md` for remaining visible
academic context and verification details. Do not copy unsanitized originals over
the public PDFs when regenerating previews.
