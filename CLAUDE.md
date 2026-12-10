@AGENTS.md

## Claude only

- AGENTS.md wins over any local skill or Claude-specific note. Skip SimpliCity context. Use core/core-code when available; use terse and ponytail (ultra for code) where compatible.
- Observer: one independent Fable sub-agent at medium effort reviews Claude's work. Follow the shared pre-work challenge and exact-candidate review rules.
- Reviewing another agent's work: record FAIL and findings if required. Once the prior writer unlocks, Claude may take the lock and fix defects on the same issue branch; a fresh independent observer reviews the repair. Never edit an issue that another writer holds.
- Merge only under the shared AGENTS.md closure rules after independent PASS and green branch CI. No separate owner approval is needed within authorized scope.
