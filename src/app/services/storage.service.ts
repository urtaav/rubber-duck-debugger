import { Injectable } from '@angular/core';

const STORAGE_KEY = 'rubber-duck.explanation';

@Injectable({ providedIn: 'root' })
export class StorageService {
  load(): string {
    try {
      return localStorage.getItem(STORAGE_KEY) || '';
    } catch {
      return '';
    }
  }

  save(text: string): void {
    try {
      if (text) {
        localStorage.setItem(STORAGE_KEY, text);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* no-op */
    }
  }

  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* no-op */
    }
  }
}
