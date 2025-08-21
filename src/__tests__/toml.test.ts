import {
  readTomlFile,
  readSaiConfig,
  readStarknetProjectConfig,
  getTomlValue,
  validateTomlConfig,
  TomlConfig,
  SaiConfig,
  StarknetProjectConfig
} from '../toml';
import * as fs from 'fs';
import * as path from 'path';

describe('TOML Utilities', () => {
  const testTomlContent = `
[project]
name = "test-project"
version = "1.0.0"

[dependencies]
starknet = "^6.0.0"

[env]
rpc_url = "https://test.com"
account_address = "0x123"
`;

  const testTomlPath = path.join(__dirname, 'test-config.toml');

  beforeEach(() => {
    // Create a test TOML file
    fs.writeFileSync(testTomlPath, testTomlContent);
  });

  afterEach(() => {
    // Clean up test file
    if (fs.existsSync(testTomlPath)) {
      fs.unlinkSync(testTomlPath);
    }
  });

  describe('readTomlFile', () => {
    it('should read and parse TOML file correctly', () => {
      const config = readTomlFile<TomlConfig>(testTomlPath);
      
      expect(config.project).toBeDefined();
      expect(config.project.name).toBe('test-project');
      expect(config.project.version).toBe('1.0.0');
      expect(config.dependencies.starknet).toBe('^6.0.0');
    });

    it('should throw error for non-existent file', () => {
      expect(() => {
        readTomlFile('non-existent.toml');
      }).toThrow('Failed to read TOML file');
    });
  });

  describe('getTomlValue', () => {
    it('should retrieve nested values correctly', () => {
      const config = readTomlFile<TomlConfig>(testTomlPath);
      
      expect(getTomlValue(config, 'project.name')).toBe('test-project');
      expect(getTomlValue(config, 'dependencies.starknet')).toBe('^6.0.0');
      expect(getTomlValue(config, 'env.rpc_url')).toBe('https://test.com');
    });

    it('should return default value for missing keys', () => {
      const config = readTomlFile<TomlConfig>(testTomlPath);
      
      expect(getTomlValue(config, 'missing.key', 'default')).toBe('default');
      expect(getTomlValue(config, 'project.missing')).toBeUndefined();
    });
  });

  describe('validateTomlConfig', () => {
    it('should validate required fields correctly', () => {
      const config = readTomlFile<TomlConfig>(testTomlPath);
      
      const requiredFields = ['project.name', 'project.version'];
      const missing = validateTomlConfig(config, requiredFields);
      expect(missing).toHaveLength(0);
    });

    it('should detect missing required fields', () => {
      const config = readTomlFile<TomlConfig>(testTomlPath);
      
      const requiredFields = ['project.name', 'project.description', 'missing.field'];
      const missing = validateTomlConfig(config, requiredFields);
      expect(missing).toContain('project.description');
      expect(missing).toContain('missing.field');
    });
  });

  describe('typed config readers', () => {
    it('should read StarknetProjectConfig with proper typing', () => {
      const config = readStarknetProjectConfig(testTomlPath);
      
      expect(config.project?.name).toBe('test-project');
      expect(config.dependencies?.starknet).toBe('^6.0.0');
    });
  });
});
