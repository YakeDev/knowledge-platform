# YAKEDEV Motion Design System

Motion supports orientation, feedback and perceived continuity; content remains readable without JavaScript or motion. Shared CSS tokens: 150 ms feedback, 250 ms hover, 400 ms panels, 600 ms reveals, 65 ms bounded stagger. Neural Core returns with a 1.8 s sine ease. No new runtime dependencies.

Scope: responsive navigation and current route, theme/color transitions, button feedback, section/card reveal, fine-pointer spotlight, statistics and results counters, reading progress and active table of contents, copy confirmation, graph highlighting and zoom, local learning progress, research indicators and editorial studio feedback.

All non-essential motion is disabled by prefers-reduced-motion. The mobile menu uses inert when collapsed; native page scrolling and zoom remain available. No animation delays reading or navigation. Research status markers are static rather than perpetual pulses to avoid implying live experiments. Page transitions are limited to entry of headings; no full-page transition blocks interaction.

QA: existing browser audit plus navigation/Escape, reading progress, pointer and touch checks. Lighthouse's existing workflow targets production, not preview; measure preview separately before release.
