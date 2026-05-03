# SSL Agentic Stack — Plugin Marketplace

A curated marketplace of plugins for the **SSL Agentic Stack** — bringing Intel internal knowledge base access directly into your AI agent workflow.

---

## Table of Contents

- [Overview](#overview)
- [Plugins](#plugins)
- [Installation &amp; Setup](#installation--setup)
  - [VS Code (GitHub Copilot / Copilot Chat)](#vs-code-github-copilot--copilot-chat)
  - [Cursor](#cursor)
  - [Claude Code](#claude-code)
- [MCP Server](#mcp-server)
- [Plugin Reference](#plugin-reference)
  - [geni-dev-plugin](#geni-dev-plugin)
  - [vdc-plugin](#vdc-plugin)
- [Example Prompts](#example-prompts)
- [Contributing](#contributing)

---

## Overview

The SSL Agentic Stack is a collection of **agent plugins** — each plugin bundles AI agent definitions, reusable skills, and optional MCP server configuration. Install a plugin in your preferred AI coding agent client (VS Code Copilot, Cursor, Claude Code) to unlock domain-specific workflows without writing custom prompts.

```
SSL-Agent-Plugins/
├── plugins/
│   ├── geni-dev-plugin/           # Query Intel internal knowledge bases via Geni MCP server
│   └── vdc-plugin/                # Manage Intel Virtual Data Center resources via VDC CLI MCP server
└── .github/
    └── plugin/
        └── marketplace.json       # Plugin registry
```

---

## Plugins

| Plugin                               | Description                                                                 | Category        |
| ------------------------------------ | --------------------------------------------------------------------------- | --------------- |
| [`geni-dev-plugin`](#geni-dev-plugin) | Query Intel internal knowledge bases (Axon, HSD) via the Geni MCP server    | Developer Tools |
| [`vdc-plugin`](#vdc-plugin)           | Manage Intel Virtual Data Center resources via the local VDC CLI MCP server | Developer Tools |

---

## Installation & Setup

### VS Code (GitHub Copilot / Copilot Chat)

1. Open **VS Code** and press `⌘ Shift P` (macOS) or `Ctrl Shift P` (Windows/Linux).
2. Search for **MCP: Add Server** and select **HTTP**.
3. Enter the server URL:
   ```
   https://laas-aks-dev04.laas.icloud.intel.com/agentgateway/api/a2a/geni/genimcpserver/
   ```
4. Name the server `geni_dev_skill` and confirm.
5. Your `.vscode/mcp.json` (or global `mcp.json`) will be updated automatically:
   ```json
   {
     "servers": {
       "geni_dev_skill": {
         "type": "http",
         "url": "https://laas-aks-dev04.laas.icloud.intel.com/agentgateway/api/a2a/geni/genimcpserver/"
       }
     }
   }
   ```
6. Open Copilot Chat with `⌥⌘B`, switch to **Agent** mode, and type `#AxonTool` to confirm the tools are available.

### Cursor

**Manual setup:**

1. Open **Cursor → Settings → Cursor Settings → MCP**.
2. Click **+ Add new global MCP server** and paste:
   ```json
   {
     "mcpServers": {
       "geni_dev_skill": {
         "type": "http",
         "url": "https://laas-aks-dev04.laas.icloud.intel.com/agentgateway/api/a2a/geni/genimcpserver/"
       }
     }
   }
   ```
3. Save and restart Cursor. The Geni tools will be available in Agent mode.

### Claude Code

**Manual setup:**

```bash
claude mcp add --transport http geni_dev_skill https://laas-aks-dev04.laas.icloud.intel.com/agentgateway/api/a2a/geni/genimcpserver/
```

Verify the server is registered:

```bash
claude mcp list
claude mcp get geni_dev_skill
```

---

## MCP Server

The `geni-dev-plugin` connects to the **Geni MCP server** (`geni_dev_skill`) following the [Model Context Protocol](https://modelcontextprotocol.io/) standard. The server exposes Intel-internal knowledge base tools as MCP-callable functions. Any MCP-compatible AI client can connect and call these tools directly.

### Available MCP Tools

| Tool             | Description                                                                             |
| ---------------- | --------------------------------------------------------------------------------------- |
| `AxonTool`     | Query Intel's Axon knowledge base for technical documentation and internal resources    |
| `HSDIndexTool` | Search Intel's HSD (Hardware Submission Database) index for hardware issues and records |

### Authentication

Both tools require short-lived authentication tokens obtained via Kerberos credentials. The `acquire-tokens` skill handles token retrieval and caching automatically — see the [Plugin Reference](#geni-dev-plugin) below.

### MCP Configuration

**`.mcp.json` (VS Code / Claude Code / other HTTP clients):**

```json
{
  "mcpServers": {
    "geni_dev_skill": {
      "type": "http",
      "url": "https://laas-aks-dev04.laas.icloud.intel.com/agentgateway/api/a2a/geni/genimcpserver/"
    }
  }
}
```

---

## Plugin Reference

### geni-dev-plugin

**Path:** `plugins/geni-dev-plugin/`

Connects to the Geni MCP server to query Intel internal knowledge bases using `AxonTool` and `HSDIndexTool`, with Kerberos-backed authentication.

**Agent:** `geni-dev` — Queries Intel's Axon knowledge base and HSD index, managing token acquisition automatically.

**Skills:**

| Skill              | Description                                                                                                                                                                                                                        |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `acquire-tokens` | Fetch short-lived Kerberos-backed authentication tokens required by `AxonTool` and `HSDIndexTool`. Tokens are cached for 30 minutes in `%TEMP%/geni-mcp/tokens.json` (Windows) or `/tmp/geni-mcp/tokens.json` (Linux/Mac). |

**Token Sources:**

| Token         | Service                                                                                             |
| ------------- | --------------------------------------------------------------------------------------------------- |
| `axonToken` | Required for `AxonTool` — fetched from `https://axon.intel.com/api/v1/token` via Kerberos      |
| `ibiToken`  | Required for `HSDIndexTool` — fetched from `https://ibi-daas-api.intel.com/login` via Kerberos |

**Configuration files:**

| File            | Use                                                           |
| --------------- | ------------------------------------------------------------- |
| `.mcp.json`   | MCP server config (HTTP transport,`http://localhost:5000/`) |
| `server.json` | MCP server metadata                                           |

**Example prompts:**

```
"Search Axon for documentation on Intel SGX attestation"
"Find HSD submissions related to memory controller errata"
"Look up the latest internal guidelines for secure boot configuration"
```

---

### vdc-plugin

**Path:** `plugins/vdc-plugin/`

Connects to the **VDC MCP server** started via the local `vdc` CLI (`vdc start-mcp`, stdio transport). The VDC CLI must be installed before use — the `install-vdc` skill handles that automatically.

**Agent:** `vdc` — Manages Intel Virtual Data Center resources via VDC MCP tools, installing the CLI on first use.

**Skills:**

| Skill           | Description                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `install-vdc` | Download and install the VDC CLI from Intel Artifactory (`af01p-fm.devtools.intel.com`). Requires Intel network / VPN. Windows x64 only. |

**Configuration files:**

| File            | Use                                                   |
| --------------- | ----------------------------------------------------- |
| `.mcp.json`   | MCP server config (stdio transport,`vdc start-mcp`) |
| `server.json` | MCP server metadata                                   |

**MCP configuration (`.mcp.json`):**

```json
{
  "mcpServers": {
    "vdc": {
      "type": "stdio",
      "command": "vdc",
      "args": ["start-mcp"]
    }
  }
}
```

**VS Code setup:**

1. Open **VS Code** and press `Ctrl Shift P`.
2. Search for **MCP: Add Server** and select **Stdio**.
3. Enter `vdc` as the command and `start-mcp` as the argument.
4. Name the server `vdc` and confirm.

**Cursor setup:**

Open **Cursor → Settings → MCP** and paste:

```json
{
  "mcpServers": {
    "vdc": {
      "command": "vdc",
      "args": ["start-mcp"],
      "type": "stdio"
    }
  }
}
```

**Claude Code setup:**

```bash
claude mcp add --transport stdio vdc -- vdc start-mcp
```

---

## Example Prompts

Below are ready-to-use prompts once the `geni-dev-plugin` is installed:

### Axon Knowledge Base

```
"Search Axon for documentation on Intel TDX"
"Find internal resources about platform firmware security guidelines"
"Look up the Axon article on Intel AMT configuration"
```

### HSD Index

```
"Search HSD for open issues related to PCIe Gen5 link training"
"Find HSD submissions for the latest memory controller stepping"
"Look up HSD records related to secure boot validation failures"
```

---

## Contributing

Contributions are welcome! To add a new plugin:

1. Create a directory under `plugins/<your-plugin-name>/`.
2. Add a `plugin.json` manifest (see `geni-dev-plugin` for the schema).
3. Add at least one agent under `agents/` and one skill under `skills/`.
4. If your plugin wraps an MCP server, include a `.mcp.json` configuration file.
5. Register your plugin in `.github/plugin/marketplace.json`.
6. Open a pull request with a description of what your plugin does.

### Plugin Schema

```json
{
  "name": "my-plugin",
  "description": "Short description of what the plugin does.",
  "version": "1.0.0",
  "author": { "name": "Your Name", "email": "you@example.com" },
  "license": "MIT",
  "keywords": ["keyword1", "keyword2"],
  "category": "security | ai | devops | developer-tools | ...",
  "agents": "agents/",
  "skills": "skills/",
  "mcpServers": "./.mcp.json"
}
```

---

*Built with ❤️ by Intel Sandbox · [MIT License](LICENSE)*
