interface StoredData {
  artifacts: any[];
  threads: any[];
  lastSync: number;
  pendingDrafts: any[];
}

const STORAGE_KEY = 'corey-offline-data';
const MAX_CACHE_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

export class OfflineStorage {
  private static instance: OfflineStorage;
  private data: StoredData;

  private constructor() {
    this.data = this.loadFromStorage();
  }

  static getInstance(): OfflineStorage {
    if (!OfflineStorage.instance) {
      OfflineStorage.instance = new OfflineStorage();
    }
    return OfflineStorage.instance;
  }

  private loadFromStorage(): StoredData {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Check if cache is still valid
        if (Date.now() - parsed.lastSync < MAX_CACHE_AGE) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Error loading offline storage:', error);
    }

    return {
      artifacts: [],
      threads: [],
      lastSync: 0,
      pendingDrafts: [],
    };
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (error) {
      console.error('Error saving offline storage:', error);
    }
  }

  // Artifacts
  setArtifacts(artifacts: any[]): void {
    this.data.artifacts = artifacts;
    this.data.lastSync = Date.now();
    this.saveToStorage();
  }

  getArtifacts(): any[] {
    return this.data.artifacts;
  }

  addArtifact(artifact: any): void {
    this.data.artifacts.unshift(artifact);
    this.data.lastSync = Date.now();
    this.saveToStorage();
  }

  updateArtifact(id: string, updates: Partial<any>): void {
    const index = this.data.artifacts.findIndex(a => a.id === id);
    if (index !== -1) {
      this.data.artifacts[index] = { ...this.data.artifacts[index], ...updates };
      this.data.lastSync = Date.now();
      this.saveToStorage();
    }
  }

  // Threads
  setThreads(threads: any[]): void {
    this.data.threads = threads;
    this.data.lastSync = Date.now();
    this.saveToStorage();
  }

  getThreads(): any[] {
    return this.data.threads;
  }

  addThread(thread: any): void {
    this.data.threads.unshift(thread);
    this.data.lastSync = Date.now();
    this.saveToStorage();
  }

  updateThread(id: string, updates: Partial<any>): void {
    const index = this.data.threads.findIndex(t => t.id === id);
    if (index !== -1) {
      this.data.threads[index] = { ...this.data.threads[index], ...updates };
      this.data.lastSync = Date.now();
      this.saveToStorage();
    }
  }

  // Pending drafts
  addPendingDraft(draft: any): void {
    this.data.pendingDrafts.push({
      ...draft,
      id: `draft-${Date.now()}`,
      timestamp: Date.now(),
    });
    this.saveToStorage();
  }

  getPendingDrafts(): any[] {
    return this.data.pendingDrafts;
  }

  clearPendingDrafts(): void {
    this.data.pendingDrafts = [];
    this.saveToStorage();
  }

  // Sync status
  getLastSync(): number {
    return this.data.lastSync;
  }

  isDataStale(): boolean {
    return Date.now() - this.data.lastSync > MAX_CACHE_AGE;
  }

  // Clear all data
  clear(): void {
    this.data = {
      artifacts: [],
      threads: [],
      lastSync: 0,
      pendingDrafts: [],
    };
    this.saveToStorage();
  }

  // Get storage size info
  getStorageInfo(): { size: number; maxSize: number; usage: string } {
    try {
      const data = JSON.stringify(this.data);
      const size = new Blob([data]).size;
      const maxSize = 5 * 1024 * 1024; // 5MB estimate
      const usage = `${(size / 1024).toFixed(1)}KB`;
      
      return { size, maxSize, usage };
    } catch {
      return { size: 0, maxSize: 0, usage: '0KB' };
    }
  }
}

// Export singleton instance
export const offlineStorage = OfflineStorage.getInstance();
