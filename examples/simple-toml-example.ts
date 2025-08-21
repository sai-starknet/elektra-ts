/**
 * Simple example demonstrating TOML reading with smol-toml
 */

import { readTomlFile, readSaiConfig, getTomlValue } from '../src/toml';

// Example usage
console.log('=== TOML Reading Example ===');

try {
  // Read the example config file
  const config = readTomlFile('./examples/config.toml');
  
  console.log('Full config:', JSON.stringify(config, null, 2));
  
  // Access specific values
  console.log('\nProject name:', getTomlValue(config, 'project.name'));
  console.log('Version:', getTomlValue(config, 'project.version'));
  console.log('RPC URL:', getTomlValue(config, 'env.rpc_url'));
  
  // Access with default values
  console.log('Description (with default):', getTomlValue(config, 'project.description', 'No description provided'));
  
} catch (error) {
  console.error('Error reading TOML:', error);
}

export {};
