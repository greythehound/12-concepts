# 12 Concepts for the Age of AI Development

An interactive, single-page field guide to the 12 fundamentals worth sharpening
now that AI writes most of the code. The job shifted from *writing* to
**reading, reviewing, and directing** what the AI hands you — and that skill
runs on a handful of concepts, each mapped here to a React / TypeScript /
micro-frontend workflow.

Each concept gets a short definition, a real code example, the **AI red flag**
to watch for, and a **self-check** you answer before revealing the answer. The
page ends with a review checklist you can tick off (progress is saved in your
browser).

## View it

No build step. Just open the page in a browser:

```
open ai-dev-concepts-course.html
```

> An internet connection is needed on first load — the two web fonts
> (Hanken Grotesk + JetBrains Mono) are fetched from Google Fonts.

## Structure

| File | Purpose |
|------|---------|
| `ai-dev-concepts-course.html` | All content and markup |
| `styles.css` | Visual design system (tokens, layout, components, responsive) |
| `script.js` | Interactivity: scroll progress, section tracking, reveal answers, checklist persistence |

Everything is vanilla HTML/CSS/JS — no framework, no bundler.

## Design

Dark-first "technical instrument" aesthetic with a light companion theme that
follows your OS preference:

- **Type:** Hanken Grotesk for reading, JetBrains Mono for code and machine-voice labels.
- **Accent:** a single acid-lime "reviewer's highlighter."
- **Code panels** stay dark in both themes — the embedded editor is a constant.
- Respects `prefers-reduced-motion` and `prefers-color-scheme`.

## Credits

Concepts, grouping, and the vibe-vs-agentic framing are from Traversy Media —
[*"12 Important Concepts In the Age of AI Software Development"*](https://www.youtube.com/watch?v=IJ-FAcYq_08)
(14 min). The React / TypeScript / micro-frontend code examples and self-checks
were added to map each concept onto a day-to-day stack.
