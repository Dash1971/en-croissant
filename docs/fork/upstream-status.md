# Upstream status — December 12, 2026

This is a status review of `Dash1971/en-croissant`, checked against GitHub on
December 12, 2026 (Asia/Tokyo). PR acceptance and integration into the maintained
branch are tracked separately.

## Our upstream contributions

| Contribution                                                                                                        | Upstream status                 | Merge commit                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| [#1106: preserve legacy puzzle databases](https://github.com/franciscoBSalgueiro/en-croissant/pull/1106)            | Merged December 12 at 09:05 JST | [`b112e692`](https://github.com/franciscoBSalgueiro/en-croissant/commit/b112e69294e7514d41da98b45d1b594a22138342) |
| [#1135: imported mate-zero reports and graphs](https://github.com/franciscoBSalgueiro/en-croissant/pull/1135)       | Merged December 12 at 09:24 JST | [`0cfc14b9`](https://github.com/franciscoBSalgueiro/en-croissant/commit/0cfc14b9701f774417f0c56ccf94711b0bdc7c35) |
| [#888: engine analysis after puzzle completion](https://github.com/franciscoBSalgueiro/en-croissant/pull/888)       | Open                            | —                                                                                                                 |
| [#946: mixed-color engine agreement arrows](https://github.com/franciscoBSalgueiro/en-croissant/pull/946)           | Open                            | —                                                                                                                 |
| [#1103: PGN metadata and latest database edits](https://github.com/franciscoBSalgueiro/en-croissant/pull/1103)      | Open                            | —                                                                                                                 |
| [#1122: duplicate engine startup and worker cleanup](https://github.com/franciscoBSalgueiro/en-croissant/pull/1122) | Open                            | —                                                                                                                 |

Both merged behaviors were already included in maintained `main`. Upstream
acceptance does not require applying them a second time.

For #1106, upstream merged the deletion guard. The fork additionally retains an
explanatory comment and two native regressions for preserving legacy files and
discovering current puzzle databases. The merged upstream file does not contain
those tests.

For #1135, upstream merged the core checkmate resolution for imported report
statistics and chart values. The fork additionally retains a stalemate fallback
for contradictory mate-zero annotations, shared outcome handling for chart
tooltips, extra frontend assertions and a native PGN lexer regression. Keep
those differences until integration and parity review. This contribution covers
saved imported evaluations; it does not establish a fix for fresh-engine move
classification in [#1102](https://github.com/franciscoBSalgueiro/en-croissant/issues/1102).

## Integration assessment

The read-only comparison used these exact revisions:

- Maintained application: `86981e18da30705f2bab8ba7f2fb097e6a127fe7`
  (fork PR #6 merged).
- Registered upstream base and fork `master` mirror at review time:
  `c8473936129bb6f1a919882e45527daa4d3a1e34` (v0.16.1).
- Observed upstream `master`:
  `0cfc14b9701f774417f0c56ccf94711b0bdc7c35`.

Upstream has **18 commits changing 43 paths** since the registered base. Changes
include the two accepted contributions, database cache invalidation, annotation
editor focus, larger engine node counts, persisted practice dates, invalid-start
PGN handling, Windows runtime packaging, localization and UI fixes.

The existing drift tool returned **conflicts**, with nine conflicted paths:

- `src-tauri/src/puzzle.rs`
- `src/components/common/EvalChart.tsx`
- `src/components/common/evalChartScore.ts`
- `src/translation/pl-PL.json`
- `src/translation/ru-RU.json`
- `src/utils/score.ts`
- `src/utils/tabs.ts`
- `src/utils/tests/fixtures/terminal-mate-zero.pgn`
- `src/utils/tests/terminalMate.test.ts`

To reproduce after fetching the observed upstream revision:

```sh
python3 scripts/fork/manage.py drift \
  --upstream-ref 0cfc14b9701f774417f0c56ccf94711b0bdc7c35 \
  --output scripts/fork/out/upstream-status-2026-12-12.json
```

The generated report stays in ignored local output. This review updates
documentation and PR metadata in the change register; the integrated base stays
at `c8473936`. A separate integration PR should resolve the conflicts, preserve
the remaining fork behavior/tests, review metadata/autosave interactions, and
run the applicable frontend, native, copied-data and real-engine checks in the
[maintenance contract](maintenance.md). No new app validation or release is
claimed by this status review.
