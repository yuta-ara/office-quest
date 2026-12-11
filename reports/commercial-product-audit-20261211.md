# Product audit — 2026-12-11

Tested gameplay source: `bd068bbf850cdbc12ae2f5042b84e4ccf882c69f`. This is a strict internal design review, not a measured player study. Scores are estimates based on actual Chromium screenshots for all 16 missions, browser interactions and code inspection. Audio is code/automation evidence only; physical audio quality, physical touch and blind first-play testing are unverified. Do not raise scores just to release.

## Verification
- Exact gameplay commit: engine CI passed (https://github.com/yuta-ara/office-quest/actions/runs/48683899766).
- Chromium 390×844, WebKit 375×812 and Chromium 320×568: 80/80 real browser automated cases passed; report.json errors 0; artifact 16472488119. Includes tap interaction and non-overlapping action dock checks.
- Independent isolated DOM model: all 160 mode/rank first stages reached optimum, 828 state operations, 0 mismatches.
- Residual path operation: 100 generated stages compared with exact maximum flow, all passed.
- Existing 15,480 ranked problems, original engine and generator IDs unchanged.

## Internal scores (not human ratings)
| Mode | Fun /20 | Clarity /20 | Visual /15 | Control /15 | Feel /10 | Pace /10 | Audio /5 | Replay /5 | Total | Remaining issue |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 稟議の迷宮 | 17 | 16 | 12 | 13 | 8 | 9 | 4 | 5 | 84 | Complex approval constraints still require checking the reference. |
| 派閥の掟 | 17 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 86 | Direct assignment works; large graphs still require optional reference. |
| 地獄のシフト表 | 17 | 18 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Direct person-to-shift controls verified; limited character motion. |
| 経費削減命令 | 18 | 18 | 12 | 14 | 8 | 9 | 4 | 5 | 88 | Tactile item selection and budget meter; visual identity still modest. |
| 納期は昨日です | 18 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Process plan and schedule visible; no physical factory animation. |
| 社長のお使い | 18 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Route selection and return cost work; map presentation remains abstract. |
| 犯人は誰だ | 17 | 17 | 12 | 14 | 8 | 8 | 4 | 5 | 85 | Evidence annotations and suspect selection; guessing can bypass reasoning. |
| 仕入先の罠 | 17 | 18 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Direct source-to-target shipments; limited shipment motion. |
| 会議室争奪戦 | 17 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 86 | Placement and timing information available; busy stages still require scroll. |
| 人事部の苦悩 | 17 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 86 | Direct assignment; comparing all scores needs reference or repeated selection. |
| 人員整理 | 17 | 18 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Coverage indicator and direct selection; presentation relatively repetitive. |
| 積めるだけ積め | 18 | 18 | 13 | 14 | 8 | 9 | 4 | 5 | 89 | Illustrated cargo and segmented capacity; stronger feedback still possible. |
| 炎上プロジェクト | 17 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 86 | Direct path selection; graph remains abstract. |
| 受注争奪戦 | 18 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Direct timeline and overlap warning; narrow bars remain visually dense. |
| 老朽化ネットワーク | 18 | 17 | 12 | 14 | 8 | 9 | 4 | 5 | 87 | Direct edge selection; dense network labels may be difficult. |
| ボトルネックを潰せ | 18 | 16 | 12 | 14 | 8 | 9 | 4 | 5 | 86 | Residual path gameplay and precise controls verified; reverse paths require learning. |

## Gate
- Implemented: all 16 individual board updates, home/select/play/result improvements, separate mobile viewport/dock, visual props, layered sound, direct calendar/shipping/flow interactions, replay, progress, evidence annotations.
- Automated verification: passed.
- Design self-evaluation: 84–89/100; 90 for every mission not reached. The visuals and animation are still closer to a polished puzzle interface than a commercial game production. No claim of complete commercial quality.
- State: rework needed; keep version and main unchanged per requested release gate.
