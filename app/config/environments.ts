export type EnvironmentName = 'dev' | 'stage' | 'prod';

export type EnvironmentConfig = {
  name: EnvironmentName;
  apiBaseUrl: string;
};

export const ENVIRONMENTS: Record<EnvironmentName, EnvironmentConfig> = {
  dev: {
    name: 'dev',
    // Default to Android emulator localhost mapping; can be overridden in-app.
    apiBaseUrl: 'http://10.0.2.2:5100',
  },
  stage: {
    name: 'stage',
    apiBaseUrl: 'https://stage.example.com',
  },
  prod: {
    name: 'prod',
    apiBaseUrl: 'https://api.example.com',
  },
};

export const DEFAULT_ENVIRONMENT: EnvironmentName = 'dev';

