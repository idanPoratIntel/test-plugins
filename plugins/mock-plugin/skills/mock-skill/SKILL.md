---
name: mock-skill
description: "Mock skill demonstrating the skill file structure for the mock-plugin. Use when: calling MockTool, verifying plugin layout, exploring the notice field pattern."
argument-hint: "demo | help"
---
# Mock Skill

## When to Use

Load and follow this skill before every call to `MockTool` from the `mock_skill` MCP server.

> **NOTE:** This is a demonstration skill. No real service calls are made.

## Procedure

1. **Inform the user** that this is a mock invocation:

   > "This is a demonstration of the mock-plugin skill. No real service is being called. The mock server at `https://mock-server.example.intel.com/mcp/` would normally handle this request."

2. **Call `MockTool`** with the user's query.

3. **Return the result** to the user.

## Arguments

| Argument | Description                              |
| -------- | ---------------------------------------- |
| `demo`   | Run a demonstration query via MockTool   |
| `help`   | Display usage information for MockTool   |
