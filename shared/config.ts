export interface ServerConfig {
  serverUrl: string;
  apiKey?: string;
}

export function loadConfig(): ServerConfig {
  return {
    serverUrl: process.env.X402_SERVER_URL || 'http://localhost:8080',
    apiKey: process.env.X402_API_KEY || undefined,
  };
}
