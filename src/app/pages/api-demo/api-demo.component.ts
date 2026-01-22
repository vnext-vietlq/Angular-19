import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { NotificationService } from '../../core/services/notification.service';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

@Component({
  selector: 'app-api-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './api-demo.component.html',
  styleUrl: './api-demo.component.css'
})
export class ApiDemoComponent implements OnInit {
  private apiService = inject(ApiService);
  private notificationService = inject(NotificationService);

  public posts: Post[] = [];
  public loading = false;
  public error: string | null = null;

  ngOnInit() {
    this.fetchPosts();
  }

  fetchPosts() {
    this.loading = true;
    this.error = null;
    this.apiService.get<Post[]>('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .subscribe({
        next: (data) => {
          this.posts = data;
          this.loading = false;
          this.notificationService.success('Đã tải dữ liệu thành công!');
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
          this.notificationService.error('Lỗi khi tải dữ liệu: ' + err.message);
        }
      });
  }

  createPost() {
    const newPost = { title: 'Post mới', body: 'Nội dung post mới', userId: 1 };
    this.apiService.post<Post>('https://jsonplaceholder.typicode.com/posts', newPost)
      .subscribe({
        next: (res) => {
          this.notificationService.success('Đã tạo post mới thành công! ID: ' + res.id);
          // JSONPlaceholder doesn't actually save, so we just show the response
        }
      });
  }
}
