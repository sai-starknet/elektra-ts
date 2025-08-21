# elektra-ts

The Elektra Starknet contract deployment system - TypeScript SDK

## Overview

Elektra is a TypeScript library for deploying and managing Starknet smart contracts. It provides a simple and intuitive API for interacting with the Starknet network.

## Installation

```bash
npm install elektra-ts
```

## Quick Start

```typescript
import { Elektra, ElektraConfig } from 'elektra-ts';

const config: ElektraConfig = {
  rpcUrl: 'https://starknet-goerli.g.alchemy.com/v2/your-api-key',
  network: 'goerli',
  privateKey: process.env.PRIVATE_KEY,
  accountAddress: process.env.ACCOUNT_ADDRESS,
};

const elektra = new Elektra(config);

// Declare a contract
const declareResult = await elektra.declare('./contracts/MyContract.cairo');

// Deploy a contract
const deployResult = await elektra.deploy('./contracts/MyContract.cairo', [123, 456]);
```

## Development

### Setup

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Run in development mode
npm run dev

# Lint code
npm run lint
```

### Project Structure

```
src/
├── index.ts          # Main entry point
├── types.ts          # Type definitions
├── utils.ts          # Utility functions
└── __tests__/        # Test files
```

## Features

- ✅ TypeScript support with full type safety
- ✅ Support for multiple Starknet networks
- ✅ Contract declaration and deployment
- ✅ Comprehensive testing setup
- ✅ ESLint and Prettier configuration
- 🚧 Account management (coming soon)
- 🚧 Transaction monitoring (coming soon)

## Configuration

The `ElektraConfig` interface supports the following options:

- `rpcUrl`: Starknet RPC endpoint
- `network`: Target network ('mainnet', 'goerli', 'sepolia', 'devnet')
- `privateKey`: (Optional) Account private key for signing transactions
- `accountAddress`: (Optional) Account address

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Run the test suite
6. Submit a pull request

## License

MIT
