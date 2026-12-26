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
native radio groups with CSS-selected descriptions. Edit descriptions and starting
prices directly in `services.html`; no JavaScript component initialization is needed.
