/**
 * TOML parsing utilities for Elektra
 */

import * as fs from 'fs';
import { parse } from 'smol-toml';

/**
 * Generic TOML configuration structure
 */
export interface TomlConfig {
  [key: string]: any;
}

/**
 * Example Starknet project configuration structure
 * Customize this based on your actual TOML structure
 */
export interface StarknetProjectConfig {
  project?: {
    name?: string;
    version?: string;
    authors?: string[];
  };
  dependencies?: {
    [packageName: string]: string;
  };
  target?: {
    [targetName: string]: {
      sierra?: boolean;
      casm?: boolean;
      [key: string]: any;
    };
  };
  tool?: {
    [toolName: string]: {
      [key: string]: any;
    };
  };
}

/**
 * Enhanced Elektra deployment configuration structure
 * Supports multiple formats for flexibility
 */
export interface ElektraTomlConfig {
  account?: {
    rpc_url?: string;
    account_address?: string;
    private_key?: string;
    keystore_path?: string;
    keystore_password?: string;
    [key: string]: any;
  };
  classes?: {
    [tag: string]: string | { hash: string; [key: string]: any };
  };
  contracts?: {
    [tag: string]: string | { address: string; [key: string]: any };
  };
  declares?: {
    [tag: string]: {
      name?: string;
      path?: string;
      file_name?: string;
      [key: string]: any;
    };
  };
  deploys?: {
    [tag: string]: {
      class?: string;
      class_hash?: string;
      salt?: string;
      unique?: boolean;
      calldata?: string[];
      wait_for_acceptance?: boolean;
      [key: string]: any;
    };
  };
}

/**
 * Legacy SAI deployment configuration structure
 * Kept for backwards compatibility
 */
export interface SaiConfig {
  world?: {
    class_hash?: string;
    address?: string;
  };
  contracts?: Array<{
    name: string;
    address?: string;
    class_hash?: string;
    [key: string]: any;
  }>;
  env?: {
    rpc_url?: string;
    account_address?: string;
    private_key?: string;
    [key: string]: any;
  };
}

/**
 * Read and parse a TOML file with type safety
 */
export function readTomlFile<T = TomlConfig>(filePath: string): T {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    return parse(fileContent) as T;
  } catch (error) {
    throw new Error(`Failed to read TOML file ${filePath}: ${error}`);
  }
}

/**
 * Read a Starknet project configuration (like Scarb.toml)
 */
export function readStarknetProjectConfig(filePath: string): StarknetProjectConfig {
  return readTomlFile<StarknetProjectConfig>(filePath);
}

/**
 * Read an Elektra deployment configuration
 */
export function readElektraConfig(filePath: string): ElektraTomlConfig {
  return readTomlFile<ElektraTomlConfig>(filePath);
}

/**
 * Read a SAI deployment configuration (legacy)
 */
export function readSaiConfig(filePath: string): SaiConfig {
  return readTomlFile<SaiConfig>(filePath);
}

/**
 * Helper function to normalize class hash references
 * Handles both string and object formats
 */
export function getClassHash(classRef: string | { hash: string }): string {
  return typeof classRef === 'string' ? classRef : classRef.hash;
}

/**
 * Helper function to normalize contract address references
 * Handles both string and object formats
 */
export function getContractAddress(contractRef: string | { address: string }): string {
  return typeof contractRef === 'string' ? contractRef : contractRef.address;
}

/**
 * Resolve class hash from declares or classes sections
 */
export function resolveClassHash(
  config: ElektraTomlConfig,
  classTag: string
): string | undefined {
  // First check if it's directly declared
  if (config.declares?.[classTag]) {
    // For declares, we need to compute/lookup the hash after declaration
    return undefined; // Will be resolved after declaration
  }
  
  // Check classes section
  if (config.classes?.[classTag]) {
    return getClassHash(config.classes[classTag]);
  }
  
  return undefined;
}

/**
 * Safely get a nested value from parsed TOML with type checking
 */
export function getTomlValue<T>(
  config: TomlConfig,
  path: string,
  defaultValue?: T
): T | undefined {
  const keys = path.split('.');
  let current: any = config;
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return defaultValue;
    }
  }
  
  return current as T;
}

/**
 * Validate that required fields exist in the TOML config
 */
export function validateTomlConfig(
  config: TomlConfig,
  requiredFields: string[]
): string[] {
  const missingFields: string[] = [];
  
  for (const field of requiredFields) {
    if (getTomlValue(config, field) === undefined) {
      missingFields.push(field);
    }
  }
  
  return missingFields;
}
