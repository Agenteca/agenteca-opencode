# Agenteca for OpenCode

Search, inspect, install and update AI agent packages (skills, agents, commands, hooks, MCP servers) from the [Agenteca](https://github.com/agenteca) catalog, without leaving [OpenCode](https://opencode.ai). Every change is shown as a plan before anything is written.

It brings into OpenCode:

- the `hub` skill, which tells the assistant how to use the catalog safely;
- the hosted Agenteca MCP server (`https://agenteca.org/mcp`), which searches and reads the catalog without running anything on your computer;
- with `ahub`, the `/hub` command too.

To install a package, the skill has OpenCode run `npx -y @agenteca/cli@0.15.1 …` in your project, after showing you the plan; OpenCode asks you before each command.

## Install

Add two lines to `~/.config/opencode/opencode.json` (or to `opencode.json` in a project):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "skills": ["https://agenteca.org/opencode/skills/"],
  "mcp": {
    "servers": {
      "agenteca": { "type": "remote", "url": "https://agenteca.org/mcp" }
    }
  }
}
```

The first line loads the `hub` skill from the Agenteca site (an [OpenCode HTTP skill catalog](https://opencode.ai/docs/skills/)); the second connects the hosted MCP server.

With [`ahub`](https://github.com/Agenteca/agenteca-cli), the same for every project, plus the `/hub` command:

```bash
ahub add Agenteca/agenteca-opencode -g --tool opencode
```

`ahub` shows the plan first: the skill in `~/.agents/skills/hub/`, the command in `~/.config/opencode/commands/hub.md`, and the MCP server added to `~/.config/opencode/opencode.json`. `ahub remove agenteca-opencode -g` takes everything back out.

## Use

```text
/hub search code review
/hub info code-review@agenteca
/hub install code-review@agenteca
/hub update
/hub login
```

`/hub login` signs you in to the private space of your company, whose extensions are then found and installed like the others.

Without the `/hub` command, ask in your own words, for example “find a code review agent in the Agenteca catalog”.

The assistant shows the plan (files, configuration changes, every hook and MCP server with its command, the security scan) and installs only after you agree.

## Requirements

OpenCode V2. To install packages: Node.js 22 or later and [Git](https://git-scm.com/downloads) (`ahub` runs with `npx`).

## Privacy

The hosted MCP server receives your searches and the names of the packages you read. `ahub` counts anonymously what is installed, removed or fails to install: see [agenteca.org/privacy](https://agenteca.org/privacy), and turn it off with `ahub config set install-count off`.

If you sign in for the private space of your company (`/hub login`, with a code that you enter yourself on GitHub, on agenteca.org for the Google or Microsoft account of your company, or on the site of your company), `ahub` keeps that sign-in on your computer and sends it only to that server, which records who read or installed which extension of the space.

## License

Apache-2.0
