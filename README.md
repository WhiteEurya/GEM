# RoboGEM project page

Generalizable Skill Discovery for Robotic Cloth Manipulation Agents through Action–Effect Mining.

Project website: https://whiteeurya.github.io/GEM/

This repository contains the static project website and its demonstration media. Research code and publication links will be added to the project page when available.

## Local framework interaction preview

Open `index.html`, then visit **Method**. Click any of the five regions of the existing framework diagram to expand its operations and evidence below the figure. Use **Collapse details** or **Full overview** to close it. A roughly one-minute guided tour starts when the framework enters view. Diagram highlights, short narration cues, evidence highlights, comparison movement, and muted video playback progress together. Pause/continue/replay controls remain available. Clicking a diagram region or manipulating evidence pauses the tour; leaving the section or backgrounding the tab pauses it until visible again. Reduced-motion preferences keep the diagram manual.

The expansion includes manuscript illustrations, a selectable difficult-state gallery, E353 before/after comparison and action/process images, effect-filtering explanations, and the existing opposite-side unfolding video. Evidence provenance and limitations appear in each panel's **Evidence source** disclosure. Added local evidence assets are under `public/images/framework-evidence/`; E353's source report and the skill document are included there. These examples illustrate separate stages, not a single fully traced discovery run.

This branch is a local preview; it has not been published.

Guidance reference: the synchronized Method walkthrough at https://robot-agent-exploration.com/ . The implementation retains RoboGEM’s diagram and evidence; it does not import RAX assets or research content.


### Vertical layout and motion revision

The full original diagram stays above the expanded evidence, including on mobile. The evidence stage uses crossfades between chapters, persistent explanation blocks, a moving focus window over the original exploration/filter figures, and layered crossfades through difficult-state images. E353 plays sampled wrist-camera frames in recorded order before returning to the fixed-view before/after comparison. Those frames come from `reports/e353_intention_outcome_20261029/frame_000105.jpg` through selected frames ending at `frame_000200.jpg`; they are explicitly labeled as sampled frames, not continuous video. Manual controls and reduced-motion support remain available.

### One-screen viewing mode

In **Method**, choose **Watch guided tour**. The existing framework moves into a modal presentation (the same SVG, player, and playback state), with a compact diagram above the active media and one synchronized narration line. The stage sizes to the viewport without scrolling or cropping the media. **View details** pauses and opens a scrollable reading drawer; **Enlarge diagram** opens the original figure. **Exit tour** or Escape restores the framework to the page, the original scroll position, and page scrolling. Escape closes the details drawer first if open. Browser reduced-motion preferences keep playback manual.

### Scroll-driven method (current default)

The Method framework now sits in a sticky, viewport-sized stage. Normal page scrolling drives five chapters and their internal visual progress; reversing scroll revisits earlier evidence. There is no wheel/touch handler, scroll snapping, timed chapter advance, or automatic page scrolling. Stage buttons remain optional jump shortcuts; **Skip walkthrough** bypasses the sticky section and focuses the following method details. Skill footage can play while its chapter is visible, and pauses outside the section. Reduced-motion users get the original static/clickable layout without a long scroll track. The viewport and evidence media are fitted at desktop and mobile sizes without cropping. Implementation: `framework-scroll.js`, the `GEM_TOUR.scrub` interface, and scoped scroll-stage styles.

### Reading-first revision (current default)

The main Method section is now a static overview with a **Read the method story** link. Scroll-driven and theater scripts are no longer loaded, and framework autoplay is disabled. Their files are retained as earlier local prototypes.

`method-story.html` is a standalone, JavaScript-free explanation: interaction records, recurring difficulties, E353 intention/outcome evidence, useful-effect selection, and a structure-conditioned skill. Core observations are directly visible; the exploration diagram is optionally expanded and the demonstration video plays only on user request. Evidence qualifications distinguish separate examples from a fully traced discovery chain. The page links back to the project and its experiments, and works locally without a server.

### Overview + sequential modules (current default)

The full framework stays above a RAX-style module player, on both the main page and `method-story.html`. Five independent panels each have their own evidence, explanation, animation, progress and source note. The active panel plays in place and advances to the next; it never scrolls the page. Reader tab selection or seeking pauses playback. Uncheck **Continue to next module** to stop after the current panel. Playback pauses when offscreen or in a background tab. Reduced-motion users start paused. The last module uses the actual video timeline and ends without looping. The standalone page retains the static narrative under **Read the full explanation at your own pace**.

Implementation is isolated in `method-modules.js` and `method-modules.css`; earlier scroll/theater prototypes remain unloaded.

### Left-hand modules + right-hand animation (current layout)

The large overview is a static image, including on the main page (its animated SVG is not mounted). Below it, all five module cards remain visible in a left rail. The active card and progress bar stay synchronized with the smaller animation, observations or video on the right. Auto progression occurs within this viewer. The rail supports Up/Down keys as well as direct selection; compact labels keep it usable on phones. Main and standalone pages share the same module implementation.

### Original module diagram + synchronized right-hand steps (current layout)

Module navigation is above the player. The left side now renders the actual selected panel from `public/images/method-animated.svg`, not a replacement photograph or a module navigation list. Each crop retains its original glyphs, embedded images, animation layers, and timing metadata. A shared playback clock drives layer reveals, nudges and arrow drawing together with the explanatory steps and progress bars on the right. Scrubbing, pausing and restarting affect both sides identically.

The main page reuses its embedded original SVG. The standalone page loads the same SVG from `method-artwork.js` to support `file://` previews. SVG definition IDs are namespaced per panel. The large overview remains static; only the lower selected module animates. The source drawings are schematic method illustrations, not generated physical experiment evidence.

### Compact left module + restored right operation view

The original animated module is now a smaller left-hand cue. The larger right-hand view restores the corresponding exploration/filter animation, difficult-state gallery, E353 sampled execution sequence, or G2 skill video. A shared progress control drives both; in the video module the video timestamp is the clock. Pause, restart, seek, and module changes pause or update the video as well. A single current-step explanation sits under the operation view. Source captions distinguish schematic diagrams from separate historical examples.

### Matched records for exploration and unexpected effects

Module 1 now uses R0059: original before image, actual action overlay, after image, original pre-execution intent, and the offline outcome annotation. Three candidates appear over the observation, candidate 2 is highlighted, and the intent/outcome box fills during the replay. The candidate list is from `reports/seam_posthoc_rank_chatgpt_20261116/calls/c2bb5296872f3c70f34bd2c524f9edff3115a1be24f051a18aa4ef9ca6dd8f66/output.json`; the executed action spatially matches rank 2, but this is retrospective ranking, not an original online selection log. Numeric scores are absent and shown as unavailable, never invented. The full selected provenance is in `public/images/framework-evidence/exploration-R0059-provenance.json`.

Module 3 uses the matched E353 before/action/after images, highlights the newly exposed image-left region, and displays the recorded intention plus observation-based outcome. Both modules link to original source descriptions. Intent is translated from the historical plan; outcome text summarizes observed changes and is not presented as an original agent utterance.


## December 2026 arXiv page revision

The hero now uses `public/videos/GEM_overview_1080p.mp4` (1920×1080, H.264 CRF 17), rendered from source observations and existing execution clips using `scripts/build_overview.py`. The old low-bitrate video remains as an archive. Fresh typography is 1080p; underlying observations and robot clips retain their original resolution. R0059 illustrates a sleeve pull that leaves body folds unresolved; E353 illustrates an image-right action followed by image-left exposure. No circular countdown is used.

The last three skill clips use continuous excerpts from the supplied G5/G7 videos, with before/after comparisons. They illustrate visible operations, not verified invocations of the released SKILL.md files. Video metadata and source intervals are recorded in `config.js`. All seven garment clips remain included.

Authors match the latest Overleaf authors.tex retrieved on December 7: Jieao Shi, Yudi Lin, Chongkai Gao (equal contribution), Lin Shao (corresponding); NUS and NTU. Public prompts and four skill documents: https://github.com/WhiteEurya/GEM-skills . Hugging Face is intentionally deferred.

Figure 8 is represented on the website by `results-bars.svg` (also PNG/PDF). Counts come from the existing configuration for G1–G7 and the manuscript for G0; no measurements were changed.

### Folded-flap example (December 12, 2026)

The Folded-flap unfolding tab uses the approved H37 detail clip: white Mario (G2), November 19, run 08, round 009. The robot opens a visible triangular flap lying on the body and reveals the print. The 19.2-second H.264 MP4 is copied unchanged from the reviewed 1204×720, 10 fps, 4× clip; before/after images and the GIF use the same action and crop. Repeated recorded frames restore the timing of the retained 32× recording without interpolation or recoloring. This demonstrates local flap opening; complete unfolding and exact geometric distances are not claimed. Media provenance is in `media-manifest.json`.
