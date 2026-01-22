import { Injectable } from '@angular/core';

/**
 * Service để quản lý localStorage một cách type-safe
 */
@Injectable({
    providedIn: 'root'
})
export class LocalStorageService {

    /**
     * Lưu dữ liệu vào localStorage
     */
    setItem<T>(key: string, value: T): void {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    }

    /**
     * Lấy dữ liệu từ localStorage
     */
    getItem<T>(key: string): T | null {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return null;
        }
    }

    /**
     * Xóa một item khỏi localStorage
     */
    removeItem(key: string): void {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    }

    /**
     * Xóa tất cả dữ liệu trong localStorage
     */
    clear(): void {
        try {
            localStorage.clear();
        } catch (error) {
            console.error('Error clearing localStorage:', error);
        }
    }

    /**
     * Kiểm tra xem key có tồn tại không
     */
    hasItem(key: string): boolean {
        return localStorage.getItem(key) !== null;
    }

    /**
     * Lấy tất cả keys trong localStorage
     */
    getAllKeys(): string[] {
        return Object.keys(localStorage);
    }
}
