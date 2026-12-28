import { readEnvString } from '@/core/utils/env';

/** Values read from the Vite environment (.env). Defaults keep the app usable without a .env file. */
export interface AppConfig {
  appName: string;
  apiBaseUrl: string;
}

export const appConfig: AppConfig = {
  appName: readEnvString(import.meta.env.VITE_APP_NAME, 'Study Island Teacher'),
  apiBaseUrl: readEnvString(import.meta.env.VITE_API_BASE_URL, ''),
};
