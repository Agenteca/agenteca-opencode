# Agenteca for OpenCode

Search, inspect, install and update AI agent packages (skills, agents, commands, hooks, MCP servers) from the [Agenteca](https://github.com/agenteca) catalog, without leaving [OpenCode](https://opencode.ai). Every change is shown as a plan before anything is written.

It brings three things into OpenCode:

- the `/hub` command;
- the `hub` skill, which tells the assistant how to use the catalog safely;
- the `agenteca` MCP server (`@agenteca/mcp`), which does the work.

## Install

With [`ahub`](https://github.com/agenteca/agenteca-cli), for every project:

```bash
ahub add agenteca/agenteca-opencode -g --tool opencode
```

`ahub` shows the plan first: the skill in `~/.agents/skills/hub/`, the command in `~/.config/opencode/commands/hub.md`, and the MCP server added to `~/.config/opencode/opencode.json`. `ahub remove agenteca-opencode -g` takes everything back out.

Without `ahub`, add the MCP server to `~/.config/opencode/opencode.json` yourself:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "agenteca": { "type": "local", "command": ["npx", "-y", "@agenteca/mcp@0.2.0"] }
    }
  }
}
```

then copy `.apm/skills/hub/` to `~/.config/opencode/skills/hub/` and `.apm/prompts/hub.prompt.md` to `~/.config/opencode/commands/hub.md`.

## Use

```text
/hub search code review
/hub info code-review@agenteca
/hub install code-review@agenteca
/hub update
```

The assistant shows the plan (files, configuration changes, every hook and MCP server with its command, the security scan) and installs only after you agree.

## Requirements

Node.js 22 or later (the MCP server runs with `npx`). OpenCode V2.

## Privacy

The MCP server runs `ahub`, which counts installs anonymously: see [install counts](https://github.com/agenteca/agenteca-cli#install-counts) to turn it off.

## License

Apache-2.0
