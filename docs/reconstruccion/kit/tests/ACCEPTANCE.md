# Acceptance matrix (real repo integration required)
Use actual fixture saves and test result logs. Tests in this package validate only reducer, not game.
- A01 build + typecheck + all existing e2e; no new console errors.
- A02 existing profile 1/2/3 and story/open/genesis save keep position, inventory, Kiro, chapter and buildings; corrupt current restored from previous; future schema read-only; no cross-mode leak.
- A03 vertical observation/foto/XP/reward persists reload; duplicate actionId and distinct repeated logical target do not duplicate reward; transaction rollback on commit failure; multi-tab conflict.
- A04 no net calls in Android launch, game, pause, reload; network module not in family bundle; no sensitive Android permissions; offline on airplane mode.
- A05 rescue already existing Kiro works; friend progress stable after imaginary 30 days absent; companion returns safely after respawn.
- A06 construct validate collider/terrain, resources deducted once, invalid does not charge, move/undo refunds; cap respected.
- A07 missions never expire, no countdown or pressure, pause/resume, revisit archive, clear fixed reward.
- A08 creative does not transfer resources/XP to survival; naturalista safe mode, photo virtual no camera prompt; Génesis independent.
- A09 no killing incentive / gore / frightening spikes in family build; reduced motion toggled; all mechanics explained in IARC.
- A10 915×412/1280×720 responsive, controls accessible, no joystick overlap, safe-area, keyboard, back/pause, single primary action.
- A11 focus loss pauses, interrupted write restores, storage full clear status, WebGL context lost recover or explanatory screen.
- A12 20 minute physical low/mid device session; log FPS p95, peak memory, thermal, battery, crashes. No assumed certification.
- A13 asset inventory licenses including existing Pixabay/CC0/Mixamo and owner's GLBs; genuine Google Play screenshots only.
- A14 user testing voluntary supervised; no identifiers or remote tracking. Record confusion/joy, not pressure.
- A15 authorized release only; verify current target API, signed AAB and Console forms.
