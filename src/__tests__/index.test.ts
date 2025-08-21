import { Elektra, ElektraConfig } from '../index';
import { isValidStarknetAddress, formatAddress } from '../utils';

describe('Elektra', () => {
  const config: ElektraConfig = {
    rpcUrl: 'https://starknet-goerli.g.alchemy.com/v2/demo',
    network: 'goerli',
  };

  let elektra: Elektra;

  beforeEach(() => {
    elektra = new Elektra(config);
  });

  it('should create an instance', () => {
    expect(elektra).toBeInstanceOf(Elektra);
  });

  it('should throw error for deploy (not implemented)', async () => {
    await expect(elektra.deploy('test.cairo')).rejects.toThrow('Not implemented yet');
  });

  it('should throw error for declare (not implemented)', async () => {
    await expect(elektra.declare('test.cairo')).rejects.toThrow('Not implemented yet');
  });
});

describe('Utils', () => {
  describe('isValidStarknetAddress', () => {
    it('should validate correct addresses', () => {
      expect(isValidStarknetAddress('0x1234567890abcdef')).toBe(true);
      expect(isValidStarknetAddress('0x0')).toBe(true);
    });

    it('should reject invalid addresses', () => {
      expect(isValidStarknetAddress('1234567890abcdef')).toBe(false);
      expect(isValidStarknetAddress('0xgg')).toBe(false);
      expect(isValidStarknetAddress('0x' + '1'.repeat(65))).toBe(false);
    });
  });

  describe('formatAddress', () => {
    it('should format addresses correctly', () => {
      expect(formatAddress('0x123')).toBe('0x' + '0'.repeat(61) + '123');
      expect(formatAddress('123')).toBe('0x' + '0'.repeat(61) + '123');
    });
  });
});
