# Azivor design

Based on the "Gradient structures" artifact. Replaced the blue Earth design in December 2026; only the name and paper-airplane logo carried over.

## Purpose

Help people who haven't made anything with AI make their first thing. Lead with what the visitor can make. Don't fill the site with write-ups of our own past projects.

Each example shows the exact message that was sent and the working result, published unedited.

## Look

- **Color:** near-black ground, off-white text and gray details. Strong color comes only from the gradients and the work itself. Orange is for keyboard focus. Values are in `src/styles/tokens.css`.
- **Type:** two voices, as in the artifact. Arial bold capitals, slightly tight, for titles, section headings and row names. Small, widely spaced monospace capitals (`.tech`) for numbers, dates, menus and short labels. Sentences stay in normal Arial. Titles are modest in size and leave the gradient room.
- **Shape:** hairlines, square image corners softened by 4px. No glass or shadows.

## Page openings

Each opening uses one of the artifact's type layouts, built as real text and links in `src/hero.mjs`.

| Page | Gradient | Layout |
| --- | --- | --- |
| Home | horizon, Cobalt palette | Type: title beside a numbered list |
| Examples | ribbon, vortex, strata, mercury, flute, aurora | Make: the message beside the running result |
| About | drift | Mark |

The lit row and Loop time follow the gradient's 12-second loop. The Loop button pauses it.

## Gradients

One live gradient per page. Any structure named in `src/gradient-structures.js` works with `Hero({gradient, palette, layout})`, plus a still of the same name in `src/assets/gradients/`.

They run at 30 frames a second, stop off-screen, and can be paused. Reduced motion shows one frame; without WebGL the still shows. Bright gradients need a shade in `components.css` so white text stays readable.

## Writing

- Plain, short and specific. Talk to the visitor about what they want to make.
- Never edit a result or its request. To change one, send a new message and publish what comes back.
- Each example says what to check before trusting it.
- No names of people. In a layout, a small label must carry a fact.
