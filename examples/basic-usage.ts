import { Elektra, ElektraConfig } from '../src';

async function main(): Promise<void> {
  // Configuration for Starknet
  const config: ElektraConfig = {
    rpcUrl: 'https://starknet-goerli.g.alchemy.com/v2/your-api-key',
    network: 'goerli',
    privateKey: process.env.PRIVATE_KEY,
    accountAddress: process.env.ACCOUNT_ADDRESS,
  };

  // Create Elektra instance
  const elektra = new Elektra(config);

  try {
    // Example: Declare a contract
    console.log('Declaring contract...');
    // const declareResult = await elektra.declare('./contracts/MyContract.cairo');
    // console.log('Contract declared:', declareResult);

    // Example: Deploy a contract
    console.log('Deploying contract...');
    // const deployResult = await elektra.deploy('./contracts/MyContract.cairo', [123, 456]);
    // console.log('Contract deployed:', deployResult);

    console.log('Example completed successfully!');
  } catch (error) {
    console.error('Error:', error);
  }
}

if (require.main === module) {
  main().catch(console.error);
}
