# Shramlekha website generator

Builds every page under `public/ShramlekhaApp/` (except `privacy/`, `terms/` and `join/`, which are hand-written).

```
python3 tools/shramlekha-site/build.py
```

- Home page text (English, Hindi, Gujarati): `content_home.py`, with extra sections in `content_growth.py`
- US and UK home pages and guides: `content_us_uk.py`; their topic pages and calculators: `content_markets.py`
- More Indian pages and Hindi guides: `content_india.py`
- Landing pages, guides, support page, Excel templates: `content_pages.py`
- Styles and scripts: `public/ShramlekhaApp/assets/site.css`, `site.js`
- App Store: when Apple releases the app, set `APP_LIVE = True` in `store.py` and run `build.py`. The buttons, wording, phone banner, QR page and `site.js` follow. For Google Play, set `STORE.android` in `site.js`.
- Share images: `swift tools/shramlekha-site/make_og.swift public/ShramlekhaApp/assets`, then convert each `og-*.png` to `og-*.jpg` (`sips -s format jpeg`) and delete the PNGs.
- Screenshots in `assets/shots/` come from the app's demo walkthrough (`integration_test/duo_shots_test.dart`, made-up data), resized to 600 px wide.

The build also rewrites the Shramlekha entries in `public/sitemap.xml` (other entries are kept) and writes `llms.txt` and `manifest.webmanifest`.

## Motion, install bar, demo video, QR and tracking

- **Text** for the voice hero, diary-to-app section, offline promise, mid-page call to action, demo and
  install bar is in `content_motion.py` (English, Hindi, Gujarati). Styles are at the end of
  `public/ShramlekhaApp/assets/site.css`; the behaviour is in `assets/site.js`. No libraries are used.
  `prefers-reduced-motion` shows the finished state with no movement.
- **Store links:** set `STORE` at the top of `assets/site.js`. The main "Get the app" buttons then open the
  visitor's own store (Play on Android, App Store on iPhone) and "Coming soon" disappears.
- **QR code / `/ShramlekhaApp/get/`:** the QR beside the store buttons (desktop only) opens `/get/`, which sends
  the phone to its store using the same `STORE` links, or to the download section until they are set. The QR
  never needs to change. To redraw it: `swift tools/shramlekha-site/make_qr.swift > public/ShramlekhaApp/assets/qr-get.svg`.
- **Demo video:** put `demo.mp4` (portrait, about 30 s, no sound needed), `demo.jpg` (poster) and captions
  `demo-en.vtt`, `demo-hi.vtt`, `demo-gu.vtt` in `public/ShramlekhaApp/assets/demo/`, then run `build.py`.
  The demo section, the "Watch 30-sec demo" hero button and the video structured data appear only when
  `demo.mp4` exists. The video loads only when tapped and starts muted.
- **Tracking:** off by default. Fill in `ANALYTICS.plausible` (site name at plausible.io) or `ANALYTICS.umami`
  (website ID at cloud.umami.is) in `site.js`. Events: `CTA click` (where: header, hero, mid, bar, download),
  `Language switch`, `Demo play`, `Scroll depth` (25/50/75/100), `Overtime calculated`, `QR open`. Both tools
  are cookie-free; add a line about them to the privacy page when you switch one on.
