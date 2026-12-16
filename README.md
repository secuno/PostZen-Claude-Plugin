# PostZen plugin for Claude

The [PostZen](https://postzen.ai) plugin for Claude: a connection to the PostZen server (`https://app.postzen.ai/mcp`) and four skills. The plugin itself is the folder [`postzen`](postzen); its README is the text of the directory listing.

## Check

Needs Node 20 or newer, with no packages to install.

```
node scripts/check.mjs
claude plugin validate ./postzen
```

## Try it locally

```
claude --plugin-dir ./postzen
```

## Release

1. Change the plugin and raise `version` in `postzen/.claude-plugin/plugin.json`.
2. Run both checks and push to `main`. Claude's directory reads the new commit from GitHub (plugin path `postzen`).

Changes to the server's tools need no release here. When a tool is added, renamed or removed, update `scripts/tools.txt`, which the check uses.

## License

The files are under the [MIT license](LICENSE). The PostZen name and logo are not part of that license and remain the property of Secuno LLC.
