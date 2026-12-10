# Yuling Yang academic website

Open `index.html` directly in a browser, or serve this folder with Python:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The site includes five research case studies, a filterable publications list, a CV with browser print styling, and a contact page. It runs on any static host. Relative links support hosting at either a domain root or a project subpath.

For a public release, confirm the release of unpublished research figures with the author and publish this folder’s contents with `index.html` at the hosting root. In the authoring workspace, update `content/` and rebuild with `python3 tools/build_site.py`.
