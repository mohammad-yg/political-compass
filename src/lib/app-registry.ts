import { createApiClient } from './api-client';
import { ApiClient } from './api-client/types';
import { createLocalStorageRepository } from './storage';
import { StorageRepository } from './storage/types';

interface Dependencies {
  baseUrl: string;

  apiClient?: ApiClient;
  storageRepository?: StorageRepository;
}

const dependencies: Dependencies = {
  baseUrl: '',
};

export const setConfig = (config: { baseUrl: string }) => {
  dependencies.baseUrl = config.baseUrl;
};

export const appRegistry = {
  get apiClient(): ApiClient {
    if (!dependencies.apiClient) {
      dependencies.apiClient = createApiClient(dependencies.baseUrl);
    }

    return dependencies.apiClient;
  },
  get storageRepository(): StorageRepository {
    if (!dependencies.storageRepository) {
      dependencies.storageRepository = createLocalStorageRepository();
    }

    return dependencies.storageRepository;
  },
};
