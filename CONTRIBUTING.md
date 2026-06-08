# Contributing to Project 2029

All policy content lives in the `content/policies/` directory as MDX files. Contributing is as simple as editing a file and opening a pull request.

## Who can contribute

Anyone. But all merges require approval from a section owner (see `CODEOWNERS`). The goal is high-quality, source-backed content. Crowdsourced opinion belongs elsewhere.

## Article structure

Each article (`content/policies/[category]/[slug].mdx`) contains three reading levels wrapped in `<ReadingLevelTabs>`:

- **Plain English**: No jargon. 6th-grade reading level. 2-minute read.
- **Policy Wonk**: Full analysis with charts and tradeoffs. 10-minute read.
- **Deep Dive**: Academic citations, methodology, open research questions.

## Frontmatter fields

```yaml
title: "Required: article title"
category: "required: matches a folder in content/policies/"
categoryLabel: "required: display name"
tldr: "required: one sentence, 30-second summary"
lastUpdated: "required: YYYY-MM-DD"
owner: "@yourhandle"
tags: ["optional", "tags"]
status: "draft | review | published"
featuredStat: "optional: a standout number, e.g. '$1,277'"
featuredStatLabel: "optional: label for the stat"
sources:
  - title: "Source title"
    url: "https://..."
    publisher: "Publisher name"
    year: 2024
    credibility: "high | medium | low"
```

## Source standards

Every factual claim needs a source. Credibility ratings:

- `high`: Peer-reviewed research, government datasets, major think tanks (NBER, Brookings, Peterson Institute, CBO, Fed)
- `medium`: Quality journalism, non-partisan policy organizations
- `low`: Use sparingly; note limitations inline

## Suggesting edits

1. Fork the repo
2. Edit the relevant `.mdx` file (or open `github.dev` for browser-based editing; press `.` on any GitHub page to launch it)
3. Open a PR with a short description of what you changed and why
4. Tag the section owner listed in `CODEOWNERS`

For new articles, open an issue first to discuss scope before writing.

## Adding a chart

Use the built-in chart components in your MDX:

```mdx
<PolicyBarChart
  title="Chart title"
  yLabel="Y axis label"
  data={[{ label: "A", value: 10 }, { label: "B", value: 20 }]}
  xKey="label"
  bars={[{ key: "value", color: "#3b82f6", label: "My metric" }]}
  source={{ title: "Source name", url: "https://..." }}
/>
```

Always include a `source` prop pointing to the dataset.

## Code of conduct

- Be precise. Cite your sources.
- Acknowledge uncertainty where it exists.
- Keep it non-partisan. Describe outcomes.
- If experts disagree, present both sides with citations.
