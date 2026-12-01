# CREA portfolio website

Static website. No build step and no server code.

| File | Page |
|---|---|
| `index.html` | Home |
| `works.html` | Our Works |
| `services.html` | Services |
| `enquiry.html` | Enquiry |

`assets/` holds images, video, fonts, scripts and the 3D model.

## Run locally

    python3 -m http.server 8000

Open http://localhost:8000. Opening the files directly from disk is not supported.

## Deploy

Upload the repository root to any static host.

## How pages render

Each page is a template rendered in the browser by `assets/js/runtime.js` with React.
Edit page content in the `.html` file. `assets/js/header-*.js` draws the header, one file per page.

Loaded from outside the repository: Google Fonts and, for the 3D model code, the Draco decoder from gstatic.com.

## Pending before public launch

- Enquiry form: no server endpoint yet (`FORM_ENDPOINT` in `enquiry.html`). It currently opens the visitor's email app addressed to enquiry@crea.in. Confirm that address.
- Our Works shows a "Sample content" label. Replace with confirmed content.
- "Shop online" shows a "shop opens soon" notice.
