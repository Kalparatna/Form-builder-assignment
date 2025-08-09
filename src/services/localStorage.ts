import { FormSchema, StorageSchema } from '../types';

const STORAGE_KEY = 'form-builder-data';
const STORAGE_VERSION = '1.0.0';

export class LocalStorageService {
  private static instance: LocalStorageService;

  static getInstance(): LocalStorageService {
    if (!LocalStorageService.instance) {
      LocalStorageService.instance = new LocalStorageService();
    }
    return LocalStorageService.instance;
  }

  private getStorageData(): StorageSchema {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return { forms: [], version: STORAGE_VERSION };
      }

      const parsed = JSON.parse(data) as StorageSchema;

      // Handle version migration if needed
      if (parsed.version !== STORAGE_VERSION) {
        return this.migrateData(parsed);
      }

      return parsed;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return { forms: [], version: STORAGE_VERSION };
    }
  }

  private saveStorageData(data: StorageSchema): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      if (error instanceof DOMException && error.code === 22) {
        // Quota exceeded
        throw new Error('Storage quota exceeded. Please delete some forms to free up space.');
      }
      throw new Error('Failed to save data to localStorage');
    }
  }

  private migrateData(oldData: StorageSchema): StorageSchema {
    // Handle data migration between versions
    return {
      ...oldData,
      version: STORAGE_VERSION
    };
  }

  getAllForms(): FormSchema[] {
    const data = this.getStorageData();
    return data.forms;
  }

  getFormById(id: string): FormSchema | null {
    const data = this.getStorageData();
    return data.forms.find(form => form.id === id) || null;
  }

  saveForm(form: FormSchema): void {
    const data = this.getStorageData();
    const existingIndex = data.forms.findIndex(f => f.id === form.id);

    const updatedForm = {
      ...form,
      updatedAt: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      data.forms[existingIndex] = updatedForm;
    } else {
      data.forms.push(updatedForm);
    }

    this.saveStorageData(data);
  }

  deleteForm(id: string): void {
    const data = this.getStorageData();
    data.forms = data.forms.filter(form => form.id !== id);
    this.saveStorageData(data);
  }

  isFormNameExists(name: string, excludeId?: string): boolean {
    const data = this.getStorageData();
    return data.forms.some(form =>
      form.name.toLowerCase() === name.toLowerCase() &&
      form.id !== excludeId
    );
  }

  getStorageInfo(): { used: number; available: number } {
    try {
      const data = JSON.stringify(this.getStorageData());
      const used = new Blob([data]).size;

      // Estimate available space (most browsers have ~5-10MB limit)
      const estimated = 5 * 1024 * 1024; // 5MB

      return {
        used,
        available: Math.max(0, estimated - used)
      };
    } catch {
      return { used: 0, available: 0 };
    }
  }

  clearAllData(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
}