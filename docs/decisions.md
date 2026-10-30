# Durable Architectural Decisions Ledger

## ADR-001: Progressive Disclosure Context Model
- **Date**: 30 October 2026
- **Context**: LLMs context window saturation during repository exploration.
- **Decision**: Enforce `AGENTS.md` root router (under 150 lines) with hierarchical subfolder index files instead of broad recursive file dumps.

## ADR-002: Proof of Work Sensor Verification
- **Date**: 30 October 2026
- **Context**: Need to eliminate unverified completions or hallucinated bug fixes.
- **Decision**: Require terminal execution of the verification suite (`vitest run`) with exit code 0 before any feature can be marked `completed` in `feature_list.json`.

## ADR-003: Entity Separation Architecture
- **Date**: 30 October 2026
- **Context**: Public listing and regulatory transparency requirements.
- **Decision**: Maintain strict separation between Kalyani Cast Tech Limited (Parent, BSE SME: 544023) and KMT Engineering Private Limited (Wholly Owned Subsidiary / SPV for Shivlakha GCT siding KEGS/08524078).

## ADR-004: SSR & Edge Redirect Consolidation
- **Date**: 30 October 2026
- **Context**: Prevent split indexing and legacy URL 404s.
- **Decision**: Dual-layer HTTP 301 redirects in Netlify `_redirects` and TanStack Start `beforeLoad` handlers for 11 canonical routes.
