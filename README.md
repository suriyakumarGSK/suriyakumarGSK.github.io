# suriyakumarGSK.github.io

Portfolio of Suriya Kumar, Product Support Engineer, Full-Stack Developer, IoT & Embedded Systems.

Live at https://suriyakumargsk.github.io/

Plain HTML, CSS and JavaScript with no dependencies and no build step. GitHub Pages serves the files as they are, so pushing to `main` deploys the site.

## Files

| Path | Contents |
| --- | --- |
| `index.html` | Home page: all main sections |
| `projects/*.html` | One page per project |
| `404.html` | Shown by GitHub Pages for unknown addresses |
| `assets/css/style.css` | All styles. Colours for both themes are at the top |
| `assets/js/theme.js` | Applies the saved theme before the page is drawn |
| `assets/js/main.js` | Theme button, mobile menu, section highlighting, copy email |
| `assets/img/icons.svg` | Icon set, used as `icons.svg#name` |
| `resume.pdf` | Resume offered for download |
| `resume/resume.html` | Source of the resume |

The header and footer are repeated in every page. Change them in all six when editing.

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening the files directly will not load the icons.

## Update the resume

Edit `resume/resume.html`, then open it in Chrome and print to PDF as `resume.pdf` with "Headers and footers" off. Or, on macOS:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --no-pdf-header-footer --print-to-pdf=resume.pdf resume/resume.html
```

## Credits

Typeface: [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License (`assets/fonts/OFL.txt`).
