/**
 * Elektra - Starknet Contract Deployment System
 * 
 * Main entry point for the Elektra deployment system
 */

import { readTomlFile, readSaiConfig, readElektraConfig, getTomlValue, SaiConfig, ElektraConfig, resolveClassHash, getClassHash, getContractAddress } from './toml';

export class Elektra {
  private config: ElektraConfig;

  constructor(config: ElektraConfig) {
    this.config = config;
  }

  /**
   * Create an Elektra instance from a TOML configuration file
   */
  static fromTomlFile(filePath: string): Elektra {
    const tomlConfig = readSaiConfig(filePath);
    
    const config: ElektraConfig = {
      rpcUrl: tomlConfig.env?.rpc_url || '',
      network: 'goerli', // Default network, can be configured in TOML
      privateKey: tomlConfig.env?.private_key,
      accountAddress: tomlConfig.env?.account_address,
    };
    
    return new Elektra(config);
  }

  /**
   * Load configuration from TOML file and merge with existing config
   */
  loadConfigFromToml(filePath: string): void {
    const tomlConfig = readTomlFile(filePath);
    
    // Merge TOML config with existing config
    const rpcUrl = getTomlValue<string>(tomlConfig, 'env.rpc_url');
    if (rpcUrl) {
      this.config.rpcUrl = rpcUrl;
    }
    
    const privateKey = getTomlValue<string>(tomlConfig, 'env.private_key');
    if (privateKey) {
      this.config.privateKey = privateKey;
    }
    
    const accountAddress = getTomlValue<string>(tomlConfig, 'env.account_address');
    if (accountAddress) {
      this.config.accountAddress = accountAddress;
    }
  }

  /**
   * Deploy a contract to Starknet
   */
  async deploy(contractPath: string, constructorArgs?: any[]): Promise<DeploymentResult> {
    console.log(`Deploying contract from ${contractPath}...`);
    console.log(`Using RPC: ${this.config.rpcUrl}`);
    
    // TODO: Implement contract deployment logic
    throw new Error('Not implemented yet');
  }

  /**
   * Declare a contract class on Starknet
   */
  async declare(contractPath: string): Promise<DeclareResult> {
    console.log(`Declaring contract from ${contractPath}...`);
    console.log(`Using RPC: ${this.config.rpcUrl}`);
    
    // TODO: Implement contract declaration logic
    throw new Error('Not implemented yet');
  }

  /**
   * Get current configuration
   */
  getConfig(): ElektraConfig {
    return { ...this.config };
  }
}

export interface ElektraConfig {
  rpcUrl: string;
  privateKey?: string;
  accountAddress?: string;
  network: 'mainnet' | 'goerli' | 'sepolia' | 'devnet';
}

export interface DeploymentResult {
  contractAddress: string;
  transactionHash: string;
  classHash: string;
}

export interface DeclareResult {
  classHash: string;
  transactionHash: string;
}

export * from './types';
export * from './utils';
