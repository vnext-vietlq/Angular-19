import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-not-found',
    standalone: true,
    imports: [RouterModule],
    template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div class="text-center">
        <h1 class="text-9xl font-bold text-purple-600 mb-4">404</h1>
        <h2 class="text-3xl font-semibold mb-6">Trang không tồn tại</h2>
        <p class="text-gray-400 mb-8">Đường dẫn bạn đang truy cập không hợp lệ hoặc đã bị xóa.</p>
        <a routerLink="/home" class="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-bold transition-all">
          Quay về Trang chủ
        </a>
      </div>
    </div>
  `
})
export class NotFoundComponent { }
