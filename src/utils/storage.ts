import secureLocalStorage from 'react-secure-storage';

const get = <T = string>(key: string): T | null => {
  const raw = secureLocalStorage.getItem(key);
  try {
    return raw === null ? null : (raw as T);
  } catch {
    return null;
  }
};

const set = (key: string, value: unknown) => {
  secureLocalStorage.setItem(key, value as any);
};

const remove = (key: string) => {
  secureLocalStorage.removeItem(key);
};

export const storage = { get, set, remove };