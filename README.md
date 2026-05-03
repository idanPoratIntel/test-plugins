# test-plugins

This repository is mirrored to [intel-sandbox/SSL-Agent-Plugins](https://github.com/intel-sandbox/SSL-Agent-Plugins).

## Mirror Setup

A GitHub Actions workflow automatically mirrors this repository to `intel-sandbox/SSL-Agent-Plugins` on every push to the `main` branch.

### Required Secret

To enable the mirror, add a repository secret named `SSL_AGENT_PLUGINS_TOKEN` with a GitHub personal access token (or fine-grained token) that has **write access** to `intel-sandbox/SSL-Agent-Plugins`.

Go to **Settings → Secrets and variables → Actions → New repository secret** and add:
- **Name:** `SSL_AGENT_PLUGINS_TOKEN`
- **Value:** A GitHub token with push access to `intel-sandbox/SSL-Agent-Plugins`