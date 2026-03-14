# x402 Plugin Template

## Structure

- `.claude/skills/` -- Claude Code skills (markdown). One per tool interaction.
- `.claude/commands/` -- Slash commands.
- `.claude/hooks/` -- Lifecycle hooks.
- `openclaw-plugin/` -- OpenClaw plugin (TypeScript). Tools + hooks.
- `shared/` -- Shared config and types.

## Rules

- Paid skills: call without payment first, present price, call with payment after confirmation.
- Error responses follow: {error, code, message, suggestion} pattern.
- Server URL from X402_SERVER_URL env var, default localhost:8080.
- Do not hardcode prices -- read from PAYMENT_REQUIRED response.
