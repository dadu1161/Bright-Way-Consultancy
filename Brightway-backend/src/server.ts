import { getConfig, ConfigError } from './config/env'; // must stay the first import: it loads .env
import { configureCloudinary, connectToDB } from './config/index';
import { createApp } from './app';
import { logError } from './utils/logger';

async function main() {
  const config = getConfig(); // throws ConfigError if the environment is unsafe or incomplete
  configureCloudinary(config);
  await connectToDB(config.mongoUri);

  createApp({ corsOrigins: config.corsOrigins }).listen(config.port, () => {
    console.log(`Server is running on http://localhost:${config.port}`);
  });
}

main().catch((error) => {
  if (error instanceof ConfigError) {
    console.error(error.message); // names only, never values
  } else {
    logError('startup failed', error);
  }
  process.exit(1);
});
