import { logger } from '../logging';

import { storageSchemas, type StorageKey, type StorageValue } from './schemas';
import { StorageRepository } from './types';

export const createLocalStorageRepository = (): StorageRepository => ({
  get<K extends StorageKey>(key: K): StorageValue<K> | null {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    try {
      const parsed = JSON.parse(raw);
      const validated = storageSchemas[key].parse(parsed);
      return validated as StorageValue<K>;
    } catch (error) {
      logger.error('storage', 'get_' + key, { error, raw });
      this.remove(key);
      return null;
    }
  },

  set<K extends StorageKey>(key: K, value: StorageValue<K>): void {
    const validated = storageSchemas[key].parse(value);
    localStorage.setItem(key, JSON.stringify(validated));
  },

  remove(key: StorageKey): void {
    localStorage.removeItem(key);
  },

  clear(): void {
    localStorage.clear();
  },
});
