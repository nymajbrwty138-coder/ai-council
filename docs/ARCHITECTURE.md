# Architecture

The product is a single web app.

- Marketing and product routes share one design system (dark midnight palette, Inter, one primary blue).
- Council roles and seed answers live in `src/lib/council/data.ts`.
- A small client store runs the mock pipeline: framing, proposing, debating, voting, synthesizing, complete.
- Voting charts read the same seed. Keys never leave the browser.

Provider and model names are data, not control-flow branches.
