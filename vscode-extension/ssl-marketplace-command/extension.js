const vscode = require('vscode');
const path = require('path');

function activate(context) {
    const disposable = vscode.commands.registerCommand('ssl.refreshMarketplace', () => {
        const scriptPath = path.join(__dirname, 'update-marketplace.ps1');
        const terminal = vscode.window.createTerminal('SSL Marketplace Update');
        terminal.show();
        terminal.sendText(`powershell -NoProfile -ExecutionPolicy Bypass -File "${scriptPath}"`);
    });
    context.subscriptions.push(disposable);
}

function deactivate() {}

module.exports = { activate, deactivate };
