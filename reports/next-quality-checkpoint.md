# Next quality pass
Base α0.7.0, main 7f3e7db. All 16 modes receive first-operation cues, personal bests, and mode-varying soundtrack. Approval preview, city and DAG maps, conflict cues, factory lanes, deduction count, shipment ledger, room conflicts, assignment scores, coverage, network cycle warning and residual flow precision panel improved. Pending: exact-commit CI, screenshot review and strict quality gate. No release yet.

Second pass: side-by-side placement boards, explicit blocked destination messages, nonmodal suboptimal feedback, fair personal records excluding hints/repeated submissions and including undo actions, correct deduction outcome, more legible flow labels and spacing, selected skill badges, bonus/conflict indicators. Exact-commit test and screenshots required.

Third pass: prevent disappearing guide on pointerdown from moving tap targets, show actual approval readiness, visual selected route sequence, persistent route reference, and redundant network link warnings. Browser test asserts the guide is dismissed after real play.

Fourth pass: home department progress directory, one-tap next uncleared stage per mode, no-miss qualification for best records, dedicated browser checks for near-optimal inline feedback and assisted clear. No gameplay engine changes.

Screenshot audit of 118348f (artifact 16482884714): all 80 browser cases passed, 0 errors. Viewed all 16 Chromium initial screens and 320px layouts; found overlapping straight shortcut edges in directed chain layouts and excessive header height on short displays. Fifth pass curves shortcut DAG edges, separates alternating node positions, improves contrast and label width, compresses short-screen branding while retaining 44px controls, adds edge-render regression assertions. Final exact-commit test pending.

## Guided practice pass
Prior exact gameplay e5e128be engine and 80-case browser QA succeeded. Added optional separate practice seeds for every mode with live guided actions, no campaign or record credit, direct transition to real stages, and mode 16 residual-path guidance. Full regression and practice tests pending.

Second guided-practice pass: live feasibility status (never reveals suspect or optimum), distinct per-mode action sounds and harmonious transposition, promotion jingle, result illustration, lazy developer-only bank fetch, practice highlight persistence for shipments and flows. Exact CI required.

Third pass: recover guided practice from incorrect placements by clearing wrong occupants first; prevent residual-path guidance on an unbalanced manually edited network. Added unit tests for all 16 separate seeds, recovery and nonleaking deduction status; real Chromium guided-practice playthroughs for all 16 modes with actual clicks and isolation of career totals. Exact CI required.

Fourth pass after reviewing e5e128be initial narrow-screen screenshots: combined home, stage navigation and sound in one 44px row; moved nonspoiler condition feedback into the existing submit control; restored a compact two-column placement shelf on 320px phones and four-person shift/suspect rows. Browser regression covers single nav and reachable home/sound controls. No engine or seed bank changes.

Fifth pass: physically animated state transitions for placement, shifts, shipments and route moves; original character variations, isometric rooms and improved industrial props; themed scene surfaces. Motion is nonblocking, pointer-transparent and respects reduced-motion. Unit tests validate exact changed-object mapping.

Sixth pass after exact 71eda8e browser QA 80/80 plus all 16 guided practice paths succeeded; artifact 16484880088 visual audit at 390×844 and 320×568 revealed unreadable labels inside short contract bars. Replaced them with full-width labeled 44px rows, an explicit time axis and conflict highlighting; verified guided evidence marking before culprit selection and distinct staff skill glyphs. Latest regression required. Independent JS DOM model of 71eda8e: 160/160 campaign stages (828 moves), 16/16 practice (54 moves), 0 errors. Audio scheduler mock: 16 distinct action motifs, 8-note promotion, mute and timer cleanup passed.

Seventh pass: eliminate duplicate contract cards now that complete timeline rows are directly operable. Practice uses those same rows. Browser QA adds actual Chromium touch-drag events, non-reduced-motion ghost verification, and WebAudio oscillator creation checks. These are automated checks, not physical-device or human listening tests.

Eighth targeted pass: deduction marks now visually eliminate only candidates inconsistent with player-authored hypotheses; unmarked evidence and hidden solution never affect the notebook. Added 100-seed invariance test. Flow graph now has visible channels, proportional filled pipes and animated flow indicators, with clear source/sink labels. Mode-specific short humorous rejection phrases preserve actionable feedback. Latest exact QA required.

Ninth targeted pass on four remaining relatively abstract modes: physical purchase basket and retained team with true move animation and reversible items, critical-path elapsed-duration strip and move totals, server-to-server direct connection on the network map with adjacent targets/costs highlighted. Browser tests exercise node-to-node connections and undo; motion descriptors covered by unit tests.

Tenth pass: recovered a browser-harness failure from canceled 9629e54/a0296c6 artifacts (48 Chromium normal cases succeeded; subsequent home transition was not observed after injected raw touch drag). The CDP session is now detached and completed animation cleanup awaited before subsequent normal taps; every home tap asserts visible home screen; failures save a fatal screenshot and always close browser processes instead of hanging the workflow. This distinguishes real navigation failure from test isolation artifacts. Latest exact CI remains the release gate.

## Tutorial redesign (user feedback: rules not understood)
Replaced first-action-only practice with 16 hand-authored, three-step interactive lessons (48 situations, per-choice correction), followed by the real guided board. First visit through quick play, next stage or explicit stage selection routes to the lesson automatically. Completion stored per mode, separate from career scores. Lessons replayable. Tests cover each step and wrong-choice recovery, all 16 Chromium practice routes plus the existing 80 campaign cases. Prior exact 8c92bc0 QA succeeded. New exact QA pending.

Tutorial pass 2: all 48 scenarios have concrete visual tokens; practice explains the reason for each next move on demand. Reopening tutorial mid-game preserves the actual board, history and elapsed play time; replay does not reset the stage. Separate clean browser context verifies first quick-play gate, lesson completion, persistent training, direct campaign entry, and in-game review return. No scoring changes.

Tutorial pass 3: actual SVG diagrams for route/dependency/flow/capacity/time constraints, illustrated physical objects in remaining examples, stateful correct/wrong scene feedback. First placement lesson for staffing, meeting, assignment and cargo requires selecting the actual object before its destination, mirroring live controls. Regression asserts unselected destination is disabled. All 48 text/choice combinations checked independently (99 outcomes). Exact QA pending.
