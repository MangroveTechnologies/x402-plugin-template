---
name: example-paid-tool
description: Template for interacting with an x402-paid MCP tool
---

# Paid Tool Interaction

## Flow

1. Call the tool WITHOUT a payment parameter
2. Server returns PAYMENT_REQUIRED with price and network details
3. Present the price: "This costs $X USDC on Base. Proceed?"
4. If confirmed, construct x402 payment using the user's wallet
5. Call the tool WITH the payment parameter (base64-encoded signature)
6. Present results

## Error Handling

- PAYMENT_REQUIRED: Expected first response. Extract payment_required field.
- PAYMENT_FAILED: Invalid signature. Ask user to retry.
- Other errors: Present message and suggestion from response.
