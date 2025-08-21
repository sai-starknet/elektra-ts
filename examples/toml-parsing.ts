import { readSaiConfig, readStarknetProjectConfig, readTomlFile } from '../src/toml';
import * as path from 'path';

async function main(): Promise<void> {
  try {
    // Example 1: Reading a generic TOML file
    console.log('=== Reading Generic TOML ===');
    const genericConfig = readTomlFile('./examples/config.toml');
    console.log('Generic config:', JSON.stringify(genericConfig, null, 2));

    // Example 2: Reading a Starknet project config (like Scarb.toml)
    console.log('\n=== Reading Starknet Project Config ===');
    try {
      const scarbConfig = readStarknetProjectConfig('./Scarb.toml');
      console.log('Project name:', scarbConfig.project?.name);
      console.log('Dependencies:', scarbConfig.dependencies);
    } catch (error) {
      console.log('No Scarb.toml found, which is expected for this example');
    }

    // Example 3: Reading a SAI deployment config
    console.log('\n=== Reading SAI Config ===');
    try {
      const saiConfig = readSaiConfig('./sai_dev.toml');
      console.log('World address:', saiConfig.world?.address);
      console.log('Contracts:', saiConfig.contracts?.map(c => c.name));
      console.log('RPC URL:', saiConfig.env?.rpc_url);
    } catch (error) {
      console.log('No sai_dev.toml found, which is expected for this example');
    }

  } catch (error) {
    console.error('Error reading TOML files:', error);
  }
}

if (require.main === module) {
  main().catch(console.error);
}
