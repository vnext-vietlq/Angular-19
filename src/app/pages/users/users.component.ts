import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './users.component.html'
})
export class UsersComponent {
  // Component này bây giờ đóng vai trò là Layout Wrapper cho các route con
}
