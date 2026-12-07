# Shramlekha website generator

Builds every page under `public/ShramlekhaApp/` (except `privacy/`, `terms/` and `join/`, which are hand-written).

```
python3 tools/shramlekha-site/build.py
```

- Home page text (English, Hindi, Gujarati): `content_home.py`
- Landing pages, guides, support page, Excel templates: `content_pages.py`
- Styles and scripts: `public/ShramlekhaApp/assets/site.css`, `site.js`
- Store links: set `STORE.ios` / `STORE.android` in `site.js` when the app is live; the buttons say "Coming soon" until then.
- Share images: `swift tools/shramlekha-site/make_og.swift public/ShramlekhaApp/assets`, then convert each `og-*.png` to `og-*.jpg` (`sips -s format jpeg`) and delete the PNGs.
- Screenshots in `assets/shots/` come from the app's demo walkthrough (`integration_test/duo_shots_test.dart`, made-up data), resized to 600 px wide.

The build also rewrites the Shramlekha entries in `public/sitemap.xml` (other entries are kept) and writes `llms.txt` and `manifest.webmanifest`.
