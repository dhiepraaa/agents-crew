# Agents Crew

A Claude Code mod that dresses up the agents in the savvy-progress **Agents** panel (`/agents-info`) and its progress band. Instead of the same pixel crab for every agent, each agent gets its own pixel costume, animated while it runs.

| Agents | Costume |
|---|---|
| Animation studio: `studio-director`, `story-writer`, `art-director`, `animator`, `sound-voice`, `editor-post`, `qc-reviewer`, `channel-strategist` | Studio crew with their own props (clapperboard, pen, palette, mic, …) |
| Construction team: `project-manager`, `engineer`, `hrd`, `procurement`, `hse`, `project-control`, `finance`, `sdcc`, `arsitek` | Pixel workers with hard hats in role colors |
| Claude Code's own: `claude`, `general-purpose`, `Plan`, `Explore`, `web-fetch`, `claude-code-guide`, `statusline-setup`, `fork` | Pixel Clawd with a prop (Explore carries a swinging magnifying glass) |
| Any other agent | A worker by model tier (fable, heavy, careful, medium, light) |

Costumes are matched by agent name; the rest of the panel (names, status, timing) is left as savvy-progress draws it.

## Requirements

- The **savvy-progress** plugin installed and enabled: this mod only redraws its sprites.
- savvy-progress's Pane hook does not pass the render on, so this mod must run before it. Add it to `prependPlugins` in `~/.claude/settings.json`:

```json
{
  "prependPlugins": ["agents-crew@agents-crew"]
}
```

Without that line the panel keeps the crabs.

## Install

```
/plugin install agents-crew --marketplace dhiepraaa/agents-crew
```

Then add the `prependPlugins` line above and run `/reload-plugins` (not `/reload-skills`).

## Develop

```
claude plugin validate .
claude plugin test .
```

## License

MIT
