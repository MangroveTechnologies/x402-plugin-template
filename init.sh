#!/bin/bash
set -e
PLUGIN_NAME=${1:?Usage: ./init.sh <plugin-name> [server-url]}
SERVER_URL=${2:-http://localhost:8080}
echo "Initializing plugin: $PLUGIN_NAME (server: $SERVER_URL)"
sed -i "s/x402-plugin-template/$PLUGIN_NAME/g" package.json
sed -i "s/x402-plugin-template-openclaw/${PLUGIN_NAME}-openclaw/g" openclaw-plugin/package.json
sed -i "s/x402-plugin/$PLUGIN_NAME/g" openclaw-plugin/openclaw.plugin.json
sed -i "s|http://localhost:8080|$SERVER_URL|g" .claude/settings.json shared/config.ts openclaw-plugin/src/index.ts
echo "Done! Edit .claude/skills/, openclaw-plugin/, and shared/ to customize."
