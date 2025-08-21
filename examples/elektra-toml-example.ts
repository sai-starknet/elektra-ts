/**
 * Example showing how to use Elektra with TOML configuration
 */

import { Elektra } from '../src/index';

async function main(): Promise<void> {
  console.log('=== Elektra TOML Configuration Example ===\n');

  try {
    // Method 1: Create Elektra instance from TOML file
    console.log('Creating Elektra from TOML file...');
    const elektra = Elektra.fromTomlFile('./examples/config.toml');
    
    const config = elektra.getConfig();
    console.log('Configuration loaded:');
    console.log('- RPC URL:', config.rpcUrl);
    console.log('- Network:', config.network);
    console.log('- Account Address:', config.accountAddress);
    console.log('- Has Private Key:', !!config.privateKey);

    // Method 2: Create instance manually and load config from TOML
    console.log('\n--- Alternative method ---');
    const elektra2 = new Elektra({
      rpcUrl: 'https://default-rpc.com',
      network: 'sepolia'
    });
    
    console.log('Before loading TOML:');
    console.log('- RPC URL:', elektra2.getConfig().rpcUrl);
    
    elektra2.loadConfigFromToml('./examples/config.toml');
    
    console.log('After loading TOML:');
    console.log('- RPC URL:', elektra2.getConfig().rpcUrl);

    // Try to use the deployment methods (they're not implemented yet)
    console.log('\n--- Testing deployment methods ---');
    try {
      await elektra.declare('./contracts/test.cairo');
    } catch (error) {
      console.log('Expected error (not implemented):', (error as Error).message);
    }

  } catch (error) {
    console.error('Error:', error);
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export {};
