# Screens

| Route | Purpose | Data |
|---|---|---|
| `/` | Marketing: hero, roles, how it works, pricing | Static fixtures |
| `/app` | Live council session against the mock provider | In-memory session store |
| `/app/voting` | Voting dashboard and answer table | Seeded member votes |
| `/app/thinking` | Deep thinking chain and budget slider | Local component state |
| `/app/keys` | Masked key manager | Memory only, reveal-once |
| `/app/studio` | Code review panel | Static source fixture |

Later blueprint parts (real providers, billing, SSO, desktop shell) are not in this build.
