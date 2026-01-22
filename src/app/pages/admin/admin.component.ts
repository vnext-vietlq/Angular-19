import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {
  private route = inject(ActivatedRoute);

  // Dữ liệu tĩnh được truyền từ cấu hình Route
  pageTitle = this.route.snapshot.data['title'];
  permissions = this.route.snapshot.data['permissions'];
}
