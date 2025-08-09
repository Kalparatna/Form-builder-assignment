import { describe, it, expect, beforeEach, vi } from 'vitest';
import { LocalStorageService } from '../localStorage';
import { FormSchema, FieldType } from '../../types';

// Mock localStorage
const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
});

describe('LocalStorageService', () => {
    let service: LocalStorageService;

    const mockForm: FormSchema = {
        id: 'test-form-1',
        name: 'Test Form',
        fields: [
            {
                id: 'field-1',
                type: FieldType.TEXT,
                label: 'Name',
                required: true,
                defaultValue: '',
                validation: [],
                isDerived: false,
                order: 0
            }
        ],
        createdAt: '2023-01-01T00:00:00.000Z',
        updatedAt: '2023-01-01T00:00:00.000Z'
    };

    beforeEach(() => {
        vi.clearAllMocks();
        service = LocalStorageService.getInstance();
    });

    it('should return empty array when no data exists', () => {
        localStorageMock.getItem.mockReturnValue(null);

        const forms = service.getAllForms();

        expect(forms).toEqual([]);
    });

    it('should save and retrieve forms', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify({
            forms: [mockForm],
            version: '1.0.0'
        }));

        const forms = service.getAllForms();

        expect(forms).toHaveLength(1);
        expect(forms[0]).toEqual(mockForm);
    });

    it('should save new form', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify({
            forms: [],
            version: '1.0.0'
        }));

        service.saveForm(mockForm);

        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'form-builder-data',
            expect.stringContaining(mockForm.id)
        );
    });

    it('should update existing form', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify({
            forms: [mockForm],
            version: '1.0.0'
        }));

        const updatedForm = { ...mockForm, name: 'Updated Form' };
        service.saveForm(updatedForm);

        expect(localStorageMock.setItem).toHaveBeenCalled();
    });

    it('should delete form', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify({
            forms: [mockForm],
            version: '1.0.0'
        }));

        service.deleteForm(mockForm.id);

        expect(localStorageMock.setItem).toHaveBeenCalledWith(
            'form-builder-data',
            expect.not.stringContaining(mockForm.id)
        );
    });

    it('should check if form name exists', () => {
        localStorageMock.getItem.mockReturnValue(JSON.stringify({
            forms: [mockForm],
            version: '1.0.0'
        }));

        expect(service.isFormNameExists('Test Form')).toBe(true);
        expect(service.isFormNameExists('Non-existent Form')).toBe(false);
    });

    it('should handle localStorage errors gracefully', () => {
        localStorageMock.getItem.mockImplementation(() => {
            throw new Error('localStorage error');
        });

        const forms = service.getAllForms();

        expect(forms).toEqual([]);
    });
});