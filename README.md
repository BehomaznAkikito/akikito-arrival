# Akikito apt. Arrival Guide — site

Mobile-first, single-page arrival guide for confirmed Airbnb guests, built from
`AKIKITO_APT_ARRIVAL_SITE_SPEC.md`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole page (all guest-facing copy) |
| `style.css` | Styles (mobile-first, no horizontal scroll) |
| `config.js` | **All map / messaging URLs — edit only this file to change links** |
| `main.js` | Copy button + hides any button whose URL in `config.js` is `""` |
| `assets/` | EXIF-stripped responsive WebP derivatives (originals in `../img` are unchanged) |

## Intentionally removed buttons

- "Open the Hiroo taxi pickup point" — Hiroo has no dedicated taxi stand;
  the page tells guests to hail a taxi on the street instead.
- "Open Airbnb Messenger" (all three) — every guest already has their own
  Airbnb message thread, so no link is needed.

## Remaining host TODO

- **Storage-room photo shows two similar black doors.** The caption currently
  describes only the passage. Confirm which door is the storage room before
  adding an arrow or a door-specific caption.

## Privacy notes

- The entrance photo `assets/third-floor-entrance-*.webp` is the host's own
  composite from `img/entrance.jpg`, published as-is (resized, EXIF-stripped).
  It deliberately shows where the entrance keypad is, because some guests
  cannot find it. It does not contain the passcode itself.
- No passcodes or room directions appear anywhere in the page, source, or
  metadata. Keep it that way.
- All image derivatives have EXIF/GPS/XMP metadata stripped.

## Local preview

```sh
python3 -m http.server 8642 --directory site
# open http://localhost:8642
```
