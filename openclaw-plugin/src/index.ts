interface RegisterOptions {
  hooks?: Record<string, Function>;
  tools?: Record<string, Function>;
}

const SERVER_URL = process.env.X402_SERVER_URL || 'http://localhost:8080';

async function callTool(name: string, params: Record<string, unknown>): Promise<unknown> {
  const response = await fetch(`${SERVER_URL}/api/v1/tools/${name}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  return response.json();
}

export function register(): RegisterOptions {
  return {
    hooks: {
      before_prompt_build: async () => ({
        prependSystemContext: 'x402 Plugin Template active. Replace example tools with your MCP server tools.',
      }),
    },
    tools: {
      example_free_tool: async (params: { query: string }) => callTool('example_free_tool', params),
      example_paid_tool: async (params: { query: string; payment?: string }) => callTool('example_paid_tool', params),
    },
  };
}
