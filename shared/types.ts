export interface ToolResult {
  error?: boolean;
  code?: string;
  message?: string;
  suggestion?: string;
  payment_required?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface PaymentRequirements {
  x402Version: number;
  scheme: string;
  network: string;
  maxAmountRequired: string;
  resource: string;
  description: string;
}
