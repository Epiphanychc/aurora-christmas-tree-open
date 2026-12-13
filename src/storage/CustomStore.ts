import {
  DEFAULT_PERSONAL_CONFIG,
  PERSONAL_CONFIG,
  clonePersonalConfig,
  type PersonalConfigData,
} from '../config/personal';

const DB_NAME = 'aurora_christmas_tree_custom_v1';
const DB_VERSION = 1;
const STORE_KV = 'kv';
const STORE_PHOTOS = 'photos';

export interface StoredTextConfig {
  recipientName: string;
  senderName: string;
  mountainReveal: {
    message: string;
    subtitle: string;
  };
  memoriesMeta: Array<{
    id: number;
    title: string;
    date: string;
    caption: string;
  }>;
  loveLetter: {
    heading: string;
    dateLine: string;
    paragraphs: string[];
    signature: string;
  };
}

export interface StoredBgmRecord {
  blob: Blob;
  name: string;
}

class CustomStore {
  private dbPromise: Promise<IDBDatabase> | null = null;
  private photoUrls = new Map<number, string>();
  private customBgmUrl: string | null = null;
  private customBgmName: string | null = null;

  private openDb(): Promise<IDBDatabase> {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_KV)) {
          db.createObjectStore(STORE_KV);
        }
        if (!db.objectStoreNames.contains(STORE_PHOTOS)) {
          db.createObjectStore(STORE_PHOTOS);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this.dbPromise;
  }

  private async getRecord<T>(storeName: string, key: IDBValidKey): Promise<T | undefined> {
    try {
      const db = await this.openDb();
      return await new Promise<T | undefined>((resolve, reject) => {
        const tx = db.transaction(storeName, 'readonly');
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve(req.result as T | undefined);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return undefined;
    }
  }

  private async putRecord(storeName: string, key: IDBValidKey, value: unknown): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  private async deleteRecord(storeName: string, key: IDBValidKey): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  /** 启动时从浏览器 IndexedDB 读取用户定制的照片、音乐与文案，并应用到 PERSONAL_CONFIG */
  public async hydrateFromStorage(): Promise<{ customBgmUrl: string | null; customBgmName: string | null }> {
    const savedText = await this.getRecord<StoredTextConfig>(STORE_KV, 'textConfig');
    if (savedText) {
      this.applyTextConfigToRuntime(savedText);
    }

    for (const mem of PERSONAL_CONFIG.memories) {
      const blob = await this.getRecord<Blob>(STORE_PHOTOS, mem.id);
      if (blob instanceof Blob) {
        this.setPhotoUrlInRuntime(mem.id, blob);
      }
    }

    const savedBgm = await this.getRecord<StoredBgmRecord>(STORE_KV, 'bgm');
    if (savedBgm && savedBgm.blob instanceof Blob) {
      this.setBgmBlobInRuntime(savedBgm.blob, savedBgm.name);
    }

    return {
      customBgmUrl: this.customBgmUrl,
      customBgmName: this.customBgmName,
    };
  }

  public applyTextConfigToRuntime(cfg: StoredTextConfig): void {
    PERSONAL_CONFIG.recipientName = cfg.recipientName;
    PERSONAL_CONFIG.senderName = cfg.senderName;
    PERSONAL_CONFIG.mountainReveal.message = cfg.mountainReveal.message;
    PERSONAL_CONFIG.mountainReveal.subtitle = cfg.mountainReveal.subtitle;
    PERSONAL_CONFIG.loveLetter.heading = cfg.loveLetter.heading;
    PERSONAL_CONFIG.loveLetter.dateLine = cfg.loveLetter.dateLine;
    PERSONAL_CONFIG.loveLetter.paragraphs = [...cfg.loveLetter.paragraphs];
    PERSONAL_CONFIG.loveLetter.signature = cfg.loveLetter.signature;

    for (const meta of cfg.memoriesMeta) {
      const target = PERSONAL_CONFIG.memories.find((m) => m.id === meta.id);
      if (target) {
        target.title = meta.title;
        target.date = meta.date;
        target.caption = meta.caption;
      }
    }
  }

  public async saveTextConfig(cfg: StoredTextConfig): Promise<void> {
    this.applyTextConfigToRuntime(cfg);
    await this.putRecord(STORE_KV, 'textConfig', cfg);
  }

  /** 客户端压缩用户上传照片至最长边 1400px JPEG，省空间且加载极快 */
  public async compressPhotoFile(file: File): Promise<Blob> {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('无法读取图片'));
        el.src = objectUrl;
      });

      const maxEdge = 1400;
      let w = img.naturalWidth || img.width;
      let h = img.naturalHeight || img.height;
      if (Math.max(w, h) > maxEdge) {
        const scale = maxEdge / Math.max(w, h);
        w = Math.max(1, Math.round(w * scale));
        h = Math.max(1, Math.round(h * scale));
      }

      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) return file;
      ctx.drawImage(img, 0, 0, w, h);

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), 'image/jpeg', 0.86)
      );
      return blob ?? file;
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  private setPhotoUrlInRuntime(memoryId: number, blob: Blob): string {
    const prev = this.photoUrls.get(memoryId);
    if (prev) URL.revokeObjectURL(prev);
    const url = URL.createObjectURL(blob);
    this.photoUrls.set(memoryId, url);
    const target = PERSONAL_CONFIG.memories.find((m) => m.id === memoryId);
    if (target) target.photo = url;
    return url;
  }

  public async savePhoto(memoryId: number, file: File): Promise<string> {
    const compressed = await this.compressPhotoFile(file);
    await this.putRecord(STORE_PHOTOS, memoryId, compressed);
    return this.setPhotoUrlInRuntime(memoryId, compressed);
  }

  public async clearPhoto(memoryId: number): Promise<void> {
    const prev = this.photoUrls.get(memoryId);
    if (prev) {
      URL.revokeObjectURL(prev);
      this.photoUrls.delete(memoryId);
    }
    await this.deleteRecord(STORE_PHOTOS, memoryId);
    const def = DEFAULT_PERSONAL_CONFIG.memories.find((m) => m.id === memoryId);
    const target = PERSONAL_CONFIG.memories.find((m) => m.id === memoryId);
    if (def && target) target.photo = def.photo;
  }

  public hasCustomPhoto(memoryId: number): boolean {
    return this.photoUrls.has(memoryId);
  }

  private setBgmBlobInRuntime(blob: Blob, name: string): string {
    if (this.customBgmUrl) URL.revokeObjectURL(this.customBgmUrl);
    this.customBgmUrl = URL.createObjectURL(blob);
    this.customBgmName = name;
    PERSONAL_CONFIG.bgmPath = this.customBgmUrl;
    PERSONAL_CONFIG.bgmLabel = name;
    return this.customBgmUrl;
  }

  public async saveBgm(file: File): Promise<{ url: string; name: string }> {
    const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 22) || '我的圣诞旋律';
    await this.putRecord(STORE_KV, 'bgm', { blob: file, name: cleanName } satisfies StoredBgmRecord);
    const url = this.setBgmBlobInRuntime(file, cleanName);
    return { url, name: cleanName };
  }

  public async clearBgm(): Promise<void> {
    if (this.customBgmUrl) {
      URL.revokeObjectURL(this.customBgmUrl);
      this.customBgmUrl = null;
      this.customBgmName = null;
    }
    await this.deleteRecord(STORE_KV, 'bgm');
    PERSONAL_CONFIG.bgmPath = DEFAULT_PERSONAL_CONFIG.bgmPath;
    PERSONAL_CONFIG.bgmLabel = DEFAULT_PERSONAL_CONFIG.bgmLabel;
  }

  public getCustomBgmInfo(): { url: string | null; name: string | null } {
    return { url: this.customBgmUrl, name: this.customBgmName };
  }

  public async resetAll(): Promise<void> {
    const db = await this.openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction([STORE_KV, STORE_PHOTOS], 'readwrite');
      tx.objectStore(STORE_KV).clear();
      tx.objectStore(STORE_PHOTOS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });

    for (const url of this.photoUrls.values()) URL.revokeObjectURL(url);
    this.photoUrls.clear();
    if (this.customBgmUrl) {
      URL.revokeObjectURL(this.customBgmUrl);
      this.customBgmUrl = null;
      this.customBgmName = null;
    }

    const fresh: PersonalConfigData = clonePersonalConfig(DEFAULT_PERSONAL_CONFIG);
    PERSONAL_CONFIG.recipientName = fresh.recipientName;
    PERSONAL_CONFIG.senderName = fresh.senderName;
    PERSONAL_CONFIG.bgmPath = fresh.bgmPath;
    PERSONAL_CONFIG.bgmLabel = fresh.bgmLabel;
    PERSONAL_CONFIG.mountainReveal.message = fresh.mountainReveal.message;
    PERSONAL_CONFIG.mountainReveal.subtitle = fresh.mountainReveal.subtitle;
    PERSONAL_CONFIG.loveLetter.heading = fresh.loveLetter.heading;
    PERSONAL_CONFIG.loveLetter.dateLine = fresh.loveLetter.dateLine;
    PERSONAL_CONFIG.loveLetter.paragraphs = [...fresh.loveLetter.paragraphs];
    PERSONAL_CONFIG.loveLetter.signature = fresh.loveLetter.signature;
    fresh.memories.forEach((m, idx) => {
      const target = PERSONAL_CONFIG.memories[idx];
      if (target) {
        target.title = m.title;
        target.date = m.date;
        target.caption = m.caption;
        target.photo = m.photo;
      }
    });
  }
}

export const customStore = new CustomStore();
