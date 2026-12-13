# HANDOFF — best-fishing-game-20261213-1200 (builder, NOT submitted)

- Game: MOONLINE — The Angler's Almanac. Static `index.html`, no network,
  keyboard+mouse. `main.ts` script-relative, no rmSync on outDir,
  output `MAKEFUN_OUTPUT_DIR` (verified: node main.ts → dossier + game +
  README + screenshots).
- Adu ide (idea only, code written fresh in builder session):
  CrowLLM free `k2-horizon-375b-a23b:free` WON (glowing Moonfish boss +
  Angler's Almanac dense panels); HCNSEC `Qwen3.8-27B` runner-up
  (gold-pulse cast, 3-band boss tension) merged in. HCNSEC DeepSeek 522'd.
- Judge: GLM 5.3 flash via HCNSEC, 9/10, "clear top-50 standout".
  Caveat: helper is text-only, so judge scored the outline + detailed
  contact-sheet description, not the pixels. Contact sheet:
  `screenshots/contact-sheet.jpg`; frames cast/reel/boss/shop/log.
- Audit (submit-failures script): all pass/skip except `repo_anchor`
  (no `.makefun/freshness.json` yet — finisher creates anchor at
  bundle/submit; false-positive note for --repo-url submits).
  `license_spdx` fixed with MIT LICENSE after first audit run.
- Systems: Gold Pulse cast timing + 4 zones, bite-window hook,
  hold/release tension reeling (surges/snap/slack), 18 species /
  6 rarities weighted by zone+weather+time+gear, day cycle, 5 weathers,
  Tackle Bazaar 4 upgrade lines, Collection Log, Moon Leviathan boss
  (night/storm, 3 shifting tension phases).
- Finisher: bundle + submit only. Repo/session post-date opening
  2026-12-13T12:00Z (built after 19:00 WIB). Deadline 2026-12-14T12:00Z.
