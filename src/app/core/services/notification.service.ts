import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
    id: string;
    type: NotificationType;
    message: string;
    duration?: number;
}

/**
 * Service để quản lý thông báo toast/notification
 */
@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private notificationsSignal = signal<Notification[]>([]);
    readonly notifications = this.notificationsSignal.asReadonly();

    private defaultDuration = 3000; // 3 seconds

    /**
     * Hiển thị thông báo success
     */
    success(message: string, duration?: number): void {
        this.show('success', message, duration);
    }

    /**
     * Hiển thị thông báo error
     */
    error(message: string, duration?: number): void {
        this.show('error', message, duration);
    }

    /**
     * Hiển thị thông báo warning
     */
    warning(message: string, duration?: number): void {
        this.show('warning', message, duration);
    }

    /**
     * Hiển thị thông báo info
     */
    info(message: string, duration?: number): void {
        this.show('info', message, duration);
    }

    /**
     * Hiển thị thông báo với type tùy chỉnh
     */
    show(type: NotificationType, message: string, duration?: number): void {
        const notification: Notification = {
            id: this.generateId(),
            type,
            message,
            duration: duration || this.defaultDuration
        };

        this.notificationsSignal.update(notifications => [...notifications, notification]);

        // Tự động xóa sau duration
        const durationMs = notification.duration ?? this.defaultDuration;
        if (durationMs > 0) {
            setTimeout(() => {
                this.remove(notification.id);
            }, durationMs);
        }
    }

    /**
     * Xóa một thông báo
     */
    remove(id: string): void {
        this.notificationsSignal.update(notifications =>
            notifications.filter(n => n.id !== id)
        );
    }

    /**
     * Xóa tất cả thông báo
     */
    clear(): void {
        this.notificationsSignal.set([]);
    }

    private generateId(): string {
        return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
}
