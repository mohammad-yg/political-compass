import { StorageKey, StorageValue } from './schemas';

export { type StorageKey, type StorageValue };

export interface StorageRepository {
  get<K extends StorageKey>(key: K): StorageValue<K> | null;
  set<K extends StorageKey>(key: K, value: StorageValue<K>): void;
  remove(key: StorageKey): void;
  clear(): void;
}
