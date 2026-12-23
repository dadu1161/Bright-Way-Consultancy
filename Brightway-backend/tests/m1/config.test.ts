import { loadConfig, ConfigError } from '../../src/config/env';

const valid = {
  MONGO_URI: 'mongodb://localhost:27017/test',
  JWT_SECRET: 'x'.repeat(40),
  CLIENT_ORIGIN: 'http://localhost:5173',
} as NodeJS.ProcessEnv;

describe('loadConfig', () => {
  it('accepts a valid environment', () => {
    const c = loadConfig(valid);
    expect(c.port).toBe(5000);
    expect(c.corsOrigins).toEqual(['http://localhost:5173']);
  });

  it('fails when JWT_SECRET is missing', () => {
    expect(() => loadConfig({ ...valid, JWT_SECRET: undefined })).toThrow(/JWT_SECRET is required/);
  });

  it('fails when JWT_SECRET is too short, without echoing it', () => {
    const secret = 'short-secret';
    try {
      loadConfig({ ...valid, JWT_SECRET: secret });
      throw new Error('should have thrown');
    } catch (e: any) {
      expect(e).toBeInstanceOf(ConfigError);
      expect(e.message).toMatch(/at least 32/);
      expect(e.message).not.toContain(secret);
    }
  });

  it('fails when MONGO_URI is missing', () => {
    expect(() => loadConfig({ ...valid, MONGO_URI: undefined })).toThrow(/MONGO_URI is required/);
  });

  it('fails when CLIENT_ORIGIN is missing or a wildcard', () => {
    expect(() => loadConfig({ ...valid, CLIENT_ORIGIN: undefined })).toThrow(/CLIENT_ORIGIN is required/);
    expect(() => loadConfig({ ...valid, CLIENT_ORIGIN: '*' })).toThrow(/not "\*"/);
  });

  it('parses a comma-separated allowlist and trims trailing slashes', () => {
    const c = loadConfig({ ...valid, CLIENT_ORIGIN: 'http://a.com/, https://b.com ' });
    expect(c.corsOrigins).toEqual(['http://a.com', 'https://b.com']);
  });

  it('rejects an invalid PORT', () => {
    expect(() => loadConfig({ ...valid, PORT: 'abc' })).toThrow(/PORT/);
  });
});
