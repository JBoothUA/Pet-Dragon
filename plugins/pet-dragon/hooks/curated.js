// Hand-picked skills Dragon can recommend from outside your own marketplaces. Only skills you invoke yourself
// (a slash command; the pack marks them user-invoked) are listed: a skill the model loads on its own needs no recommending.
// Each entry installs through its pack's plugin; addMarketplace is the source to `claude plugin marketplace add` first when
// the pack is not in a marketplace you already have. Every skill here runs as a slash command.
// Each entry installs through its pack's plugin. Windows-only today, so packs that do not run on Windows are left out.
export const CURATED_PACKS = [
  {
    // https://github.com/mattpocock/skills (plugin: mattpocock-skills in the official marketplace)
    spec: 'mattpocock-skills@claude-plugins-official',
    marketplace: 'claude-plugins-official',
    url: 'https://github.com/mattpocock/skills',
    skills: [
      ['ask-matt', 'Not sure which skill or workflow fits? Routes you to the right skill for the situation'],
      ['grill-with-docs', 'Plan a change in a repo when the design is fuzzy: an interview that records domain glossary terms and architecture decisions (ADR) as they settle'],
      ['grill-me', 'Pressure-test a plan or design with a relentless one-question-at-a-time interview before building'],
      ['improve-codebase-architecture', 'Scan the codebase for tangled or shallow modules, report deepening opportunities, then discuss the chosen one'],
      ['to-spec', 'Turn the current conversation into a written spec published to the issue tracker'],
      ['to-tickets', 'Break a plan or spec into small vertical-slice tickets with blocking dependencies'],
      ['implement', 'Build a spec or ticket test-first, then review the result'],
      ['implement-spec', 'Implement a whole spec with many tickets on one integration branch using parallel subagents'],
      ['wayfinder', 'Plan a huge multi-session initiative as a shared map of decision tickets'],
      ['triage', 'Triage an issue backlog through a state machine of roles and labels'],
      ['retro', 'After a session where the agent struggled, suggest improvements to its environment: navigation pointers, automated checks, review rules'],
      ['handoff', 'Compact this conversation into a handoff document so a fresh session can carry on the work'],
      ['to-questionnaire', 'Turn a decision that needs someone else’s knowledge into a questionnaire to send them'],
      ['wait-what', 'A message did not land: re-explain it in plain English with the project vocabulary'],
      ['teach', 'Learn a new concept or skill across several sessions with a guided teaching plan'],
    ],
  },
  {
    // https://github.com/alirezarezvani/claude-skills: all of these are in the engineering-advanced-skills bundle
    spec: 'engineering-advanced-skills@claude-code-skills',
    marketplace: 'claude-code-skills',
    addMarketplace: 'alirezarezvani/claude-skills',
    url: 'https://github.com/alirezarezvani/claude-skills',
    skills: [
      ['pr-review-expert', 'Review a pull request before merge: blast radius, security scan, test coverage change'],
      ['commit-craft', 'Split a tangled working tree into small reviewable commits, block staged secrets, lint commit messages'],
      ['skill-security-auditor', 'Scan a skill or plugin for command injection, data exfiltration and prompt injection before you install it'],
      ['dependency-auditor', 'Audit package dependencies for vulnerabilities, license compliance and plan upgrades'],
      ['api-design-reviewer', 'Lint a REST API, detect breaking changes and score the design'],
      ['ci-cd-pipeline-builder', 'Generate a CI pipeline config (GitHub Actions or GitLab CI) from the project stack'],
      ['tech-debt-tracker', 'Scan for tech debt, prioritize it and track the trend'],
      ['changelog-generator', 'Turn conventional commits into a structured changelog and release notes'],
      ['env-secrets-manager', 'Manage .env files, detect leaked secrets and plan credential rotation'],
      ['runbook-generator', 'Generate operational runbooks with commands from a codebase'],
      ['codebase-onboarding', 'Generate onboarding documentation for a new developer from the codebase'],
      ['database-designer', 'Analyze a database schema, draw an ERD, optimize indexes, generate migrations'],
      ['migration-architect', 'Plan a risky migration with a compatibility check and a rollback plan'],
      ['agent-designer', 'Design a multi-agent system: orchestration patterns, tool schemas, evaluation'],
      ['mcp-server-builder', 'Build an MCP server from an OpenAPI spec'],
      ['agent-run-forensics', 'Check what an agent run did against what it claimed, from the session transcript'],
    ],
  },
  {
    // https://github.com/jeffallan/claude-skills: one plugin holds all 72 role skills
    spec: 'fullstack-dev-skills@fullstack-dev-skills',
    marketplace: 'fullstack-dev-skills',
    addMarketplace: 'jeffallan/claude-skills',
    url: 'https://github.com/jeffallan/claude-skills',
    skills: [
      ['feature-forge', 'Turn a vague feature request into requirements and a written spec'],
      ['architecture-designer', 'System design, choosing an architecture, writing architecture decision records'],
      ['security-reviewer', 'Security code review: SAST analysis and vulnerability hunting'],
      ['secure-code-guardian', 'Write secure code: authentication, input validation, preventing vulnerabilities'],
      ['test-master', 'Plan an overall testing strategy: unit, integration, end-to-end, performance, security'],
      ['playwright-expert', 'Browser automation and end-to-end tests with Playwright'],
      ['debugging-wizard', 'Systematic debugging to find the root cause of a bug in any language'],
      ['api-designer', 'Design a REST API: OpenAPI, versioning, resource modelling'],
      ['monitoring-expert', 'Set up logging, metrics, tracing and alerting'],
      ['sre-engineer', 'Site reliability: incident response and SLO/SLA management'],
      ['spec-miner', 'Reverse-engineer a specification from undocumented legacy code'],
      ['database-optimizer', 'Tune slow database queries and indexing strategy'],
      ['legacy-modernizer', 'Plan a legacy code modernization and migration strategy'],
      ['the-fool', 'Challenge a plan or decision with five structured reasoning modes'],
    ],
  },
]
