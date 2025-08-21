/**
 * Type definitions for Elektra
 */

export interface ContractClass {
  abi: any[];
  program: any;
  entry_points_by_type: any;
}

export interface Account {
  address: string;
  privateKey: string;
}

export interface Network {
  name: string;
  rpcUrl: string;
  chainId: string;
}

export interface Transaction {
  hash: string;
  status: 'pending' | 'accepted_on_l2' | 'accepted_on_l1' | 'rejected';
}

export interface ContractCallOptions {
  maxFee?: string;
  version?: string;
}
