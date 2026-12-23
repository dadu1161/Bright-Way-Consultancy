import dotenv from 'dotenv';

// Load .env before anything else reads process.env.
// Every module that needs configuration must import from this file
// and read values at call time, never at module load.
dotenv.config();

export const MIN_JWT_SECRET_LENGTH = 32;

export interface AppConfig {
  mongoUri: string;
  jwtSecret: string;
  port: number;
  corsOrigins: string[];
  cloudinary?: { cloudName: string; apiKey: string; apiSecret: string };
}

export class ConfigError extends Error {}

/** Pure and testable: validates a source object and returns the config or throws ConfigError. */
export function loadConfig(source: NodeJS.ProcessEnv = process.env): AppConfig {
  const problems: string[] = [];

  const mongoUri = (source.MONGO_URI || '').trim();
  if (!mongoUri) problems.push('MONGO_URI is required');

  const jwtSecret = source.JWT_SECRET || '';
  if (!jwtSecret) {
    problems.push('JWT_SECRET is required');
  } else if (jwtSecret.length < MIN_JWT_SECRET_LENGTH) {
    problems.push(`JWT_SECRET must be at least ${MIN_JWT_SECRET_LENGTH} characters`);
  }

  const port = source.PORT ? Number(source.PORT) : 5000;
  if (!Number.isInteger(port) || port <= 0 || port > 65535) problems.push('PORT must be a valid port number');

  const corsOrigins = (source.CLIENT_ORIGIN || '')
    .split(',')
    .map((o) => o.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (corsOrigins.length === 0) problems.push('CLIENT_ORIGIN is required (comma-separated list of allowed origins)');
  if (corsOrigins.includes('*')) problems.push('CLIENT_ORIGIN must be an explicit list, not "*"');

  if (problems.length) {
    throw new ConfigError(`Invalid configuration:\n - ${problems.join('\n - ')}`);
  }

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = source;
  const cloudinary =
    CLOUDINARY_CLOUD_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET
      ? { cloudName: CLOUDINARY_CLOUD_NAME, apiKey: CLOUDINARY_API_KEY, apiSecret: CLOUDINARY_API_SECRET }
      : undefined;

  return { mongoUri, jwtSecret, port, corsOrigins, cloudinary };
}

let cached: AppConfig | undefined;

/** Validated config, read once on first use. Throws ConfigError if the environment is invalid. */
export function getConfig(): AppConfig {
  if (!cached) cached = loadConfig();
  return cached;
}

/** For tests only. */
export function resetConfigCache(): void {
  cached = undefined;
}

export const getJwtSecret = (): string => getConfig().jwtSecret;
