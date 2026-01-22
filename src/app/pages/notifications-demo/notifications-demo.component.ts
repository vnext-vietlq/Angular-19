import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-notifications-demo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notifications-demo.component.html',
  styleUrl: './notifications-demo.component.css'
})
export class NotificationsDemoComponent {
  private notificationService = inject(NotificationService);

  public message = 'Đây là một thông báo demo!';
  public duration = 3000;

  showSuccess() {
    this.notificationService.success(this.message || 'Thành công!', this.duration);
  }

  showError() {
    this.notificationService.error(this.message || 'Đã xảy ra lỗi!', this.duration);
  }

  showWarning() {
    this.notificationService.warning(this.message || 'Cảnh báo!', this.duration);
  }

  showInfo() {
    this.notificationService.info(this.message || 'Thông tin mới!', this.duration);
  }

  clearAll() {
    this.notificationService.clear();
  }

  get notifications() {
    return this.notificationService.notifications();
  }

  removeNotification(id: string) {
    this.notificationService.remove(id);
  }
}
