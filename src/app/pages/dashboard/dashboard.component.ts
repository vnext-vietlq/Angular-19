import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WindowSizeService } from '../../core/services/window-size.service';
import { UtilityService } from '../../core/services/utility.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  public windowSizeService = inject(WindowSizeService);
  public utilityService = inject(UtilityService);

  // Demo data for UtilityService
  public today = new Date();
  public sampleAmount = 1250000;
  public longText = 'Đây là một đoạn văn bản rất dài để demo tính năng truncate text của UtilityService trong Angular 19.';
  public randomStr = '';

  generateRandom() {
    this.randomStr = this.utilityService.randomString(12);
  }

  copyText() {
    this.utilityService.copyToClipboard('Hello from Angular 19!');
  }
}
