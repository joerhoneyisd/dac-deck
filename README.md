# Arts & Culture website redesign: discovery deck

A static HTML slide deck for the LA County Department of Arts & Culture
discovery-phase meeting. 12 slides, roughly 12–15 minutes. It needs no build step
and no internet connection.

## Present

Open `index.html` in Chrome or Edge, then press **F** for fullscreen.

The deck opens on a blank **standby** slide (slide 0) in the cover's dark
colour, so you can arrange screens and the notes window before you start.
Advance to slide 1 to begin; the notes timer starts then. Going back to
standby resets the timer to 00:00.

| Key | Action |
| --- | --- |
| → · Space · PageDown · click right | Next slide |
| ← · PageUp · click left third | Previous slide |
| Home / End | Standby / last slide |
| F | Toggle fullscreen |
| N | Open speaker notes in their own window |

Clickers that send PageUp/PageDown work.

**Speaker notes.** Press **N** to open the notes in a separate popup window
that you can drag to another monitor. It shows the current slide's notes, the
next slide's title and a running timer (click it to restart). Arrow keys and a
clicker also work while the notes window has focus. If the browser blocks the
popup, allow popups for the page or use the drawer that opens at the bottom
instead. The URL hash tracks the slide
(`index.html#7`; `#0` is standby).

## Youth Link LA screenshots (optional)

Slide 3 has room for three images. Save them as `assets/youthlink/1.png`,
`2.png` and `3.png`. They are cropped from the top to fill each frame, so
landscape screenshots work best. If a file is missing, its frame is skipped,
and with none present the slide lays itself out without them.

## Leave-behind PDF

In Chrome, open Print, choose **Save as PDF**, set Margins to **None** and
turn on **Background graphics**. Each slide prints fully built on its own page.

## Files

- `index.html`: slide content and speaker notes (`<aside class="notes">`)
- `deck.css`: layout and visual system (colours follow Mike's walkthrough deck)
- `deck.js`: navigation, scaling, icon drawing and build animations
