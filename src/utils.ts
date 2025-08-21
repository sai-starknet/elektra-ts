/**
 * Utility functions for Elektra
 */

/**
 * Convert a hex string to a BigInt
 */
export function hexToBigInt(hex: string): bigint {
  return BigInt(hex);
}

/**
 * Convert a BigInt to a hex string
 */
export function bigIntToHex(value: bigint): string {
  return '0x' + value.toString(16);
}

/**
 * Validate a Starknet address
 */
export function isValidStarknetAddress(address: string): boolean {
  if (!address.startsWith('0x')) {
    return false;
  }
  
  const hex = address.slice(2);
  if (hex.length > 64) {
    return false;
  }
  
  return /^[0-9a-fA-F]+$/.test(hex);
}

/**
 * Format a contract address with proper padding
 */
export function formatAddress(address: string): string {
  if (!address.startsWith('0x')) {
    address = '0x' + address;
  }
  
  const hex = address.slice(2);
  return '0x' + hex.padStart(64, '0');
}

/**
 * Sleep for a specified number of milliseconds
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Re-export TOML utilities
export * from './toml';
