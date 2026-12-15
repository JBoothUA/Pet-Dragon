// Hand-picked skills Dragon can recommend from outside your own marketplaces. Only skills you invoke yourself
// (a slash command; the pack marks them user-invoked) are listed: a skill the model loads on its own needs no recommending.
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
]
