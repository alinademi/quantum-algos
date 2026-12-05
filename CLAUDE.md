@AGENTS.md

## Claude only

- Not a SimpliCity project: load no SimpliCity skills. Use only `terse` and `ponytail` (ultra for code).
- Observer: one sub-agent on Fable at medium effort reviews Claude's work.
- Reviewing another agent's work: when you find defects, do not send the issue back. Lock it and fix them yourself on the same issue branch. Your Fable observer then reviews the fix.
- When your Fable observer passes and branch CI is green, merge to `main` and close the ticket. No need to ask the owner.
