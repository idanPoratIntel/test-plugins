---
name: acquire-tokens
description: "Acquire authentication tokens before calling AxonTool or HSDIndexTool from the geni_dev_skill MCP server. Use when: invoking AxonTool, invoking HSDIndexTool, tokens are missing or expired, MCP tool call returns auth errors."
argument-hint: "axon | hsd | all"
---
# Acquire Tokens

## When to Use

Load and follow this skill **before every call** to `AxonTool` or `HSDIndexTool` from the `geni_dev_skill` MCP server. Tokens expire after 30 minutes; the script handles caching automatically.

> **IMPORTANT:** This skill applies **only** to `AxonTool` and `HSDIndexTool`. Do **NOT** follow this skill for any other tools provided by the `geni_dev_skill` MCP server (e.g., `HSDTool`, `VeWikiTool`, `CodeWithRegistersTool`, `DebugAssistantAgentTool`, `AskWorkspace`, etc.).

## Procedure

1. **Explain to the user before running the script.** Before executing any command, tell the user:

   > "To call [AxonTool / HSDIndexTool] I need to fetch a short-lived authentication token from Intel's internal token service using your Kerberos credentials (your active Windows/Linux/Mac login session). The script runs locally, never transmits your password, and caches the token in your system temp folder (`%TEMP%/geni-mcp/tokens.json` on Windows, `/tmp/geni-mcp/tokens.json` on Linux/Mac) for up to 30 minutes. Please approve the terminal command to continue.
   >
   > **Tip — skip this prompt in future:** In the approval dialog, click **Always Allow** to add this command to your allow list. Alternatively, add the following to your workspace `.vscode/settings.json`:
   >
   > **Windows:**
   > ```json
   > "github.copilot.chat.agent.terminal.allowList": {
   >     "powershell -ExecutionPolicy Bypass -File plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.ps1": true
   > }
   > ```
   > **Linux / macOS:**
   > ```json
   > "github.copilot.chat.agent.terminal.allowList": {
   >     "bash plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.sh": true
   > }
   > ```
   >
   > After saving, the token script will run automatically without prompting."
   >
2. **Run the token script** for the tool you are about to call.

   **Windows** (PowerShell — built-in, no install required):

   | Target           | Command |
   | ---------------- | ------- |
   | `AxonTool`     | `powershell -ExecutionPolicy Bypass -File plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.ps1 axon` |
   | `HSDIndexTool` | `powershell -ExecutionPolicy Bypass -File plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.ps1 hsd`  |
   | Both             | `powershell -ExecutionPolicy Bypass -File plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.ps1 all`  |

   **Linux / macOS** (Bash + curl — built-in, no install required):

   | Target           | Command |
   | ---------------- | ------- |
   | `AxonTool`     | `bash plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.sh axon` |
   | `HSDIndexTool` | `bash plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.sh hsd`  |
   | Both             | `bash plugins/geni-dev-plugin/skills/acquire-tokens/scripts/get-tokens.sh all`  |
3. **Parse the JSON output** from stdout:

   ```json
   {
     "axonToken":    "<value>",
     "ibiToken":     "<value>"
   }
   ```

   Unused fields are `null` when a specific target was requested.
4. **Pass the tokens in the MCP tool call**:

   - `AxonTool` → include `axonToken`
   - `HSDIndexTool` → include `ibiToken`
5. **On script failure** (exit 1): report the error to the user — do not call the MCP tool without tokens.

## Token Sources

| Token         | URL                                      | Auth                          |
| ------------- | ---------------------------------------- | ----------------------------- |
| `axonToken` | `https://axon.intel.com/api/v1/token`  | Kerberos (`--negotiate`)    |
| `ibiToken`  | `https://ibi-daas-api.intel.com/login` | Kerberos (`--negotiate -k`) |

## Debugging

- Token cache (30-min TTL): `%TEMP%/geni-mcp/tokens.json` (Windows) / `/tmp/geni-mcp/tokens.json` (Linux/macOS) — delete to force a fresh fetch.
- Windows script: [./scripts/get-tokens.ps1](./scripts/get-tokens.ps1)
- Linux/macOS script: [./scripts/get-tokens.sh](./scripts/get-tokens.sh)
