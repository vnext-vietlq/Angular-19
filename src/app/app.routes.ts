import { Routes, UrlSegment } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { UsersComponent } from './pages/users/users.component';
import { authGuard } from './core/guards/auth.guard';
import { deactivateGuard } from './core/guards/deactivate.guard';
import { userResolver } from './core/resolvers/user.resolver';
import { RouteLocalService } from './core/services/route-local.service';
import { NotFoundComponent } from './pages/not-found/not-found.component';

// 14. Custom Matcher Function
// Khớp với các URL có định dạng 'legacy/any-text'
export function legacyMatcher(url: UrlSegment[]) {
    return url.length >= 1 && url[0].path === 'legacy'
        ? { consumed: url, posParams: { oldPath: url[url.length - 1] } }
        : null;
}

export const routes: Routes = [
    // 1. Basic Route + 11. Static Title
    {
        path: 'home',
        component: HomeComponent,
        title: 'Trang Chủ | Angular 19 App'
    },

    {
        path: 'about',
        component: AboutComponent,
        title: 'Giới Thiệu'
    },

    // 2. Redirect Route
    { path: '', redirectTo: '/home', pathMatch: 'full' },

    // 3. Nested Routes + 5. Lazy Loading (loadChildren)
    {
        path: 'users',
        component: UsersComponent,
        loadChildren: () => import('./pages/users/users.routes').then(m => m.USERS_ROUTES),
        title: 'Quản Lý Người Dùng'
    },

    // 4. Lazy Loading (loadComponent) + 7. Parameterized Route + 10. Resolve + 11. Dynamic Title
    {
        path: 'profile/:id',
        loadComponent: () => import('./pages/profile/profile.component').then(m => m.ProfileComponent),
        resolve: { user: userResolver },
        title: 'Hồ Sơ Người Dùng' // Có thể dùng TitleStrategy để làm dynamic title từ data resolve
    },

    // 12. Component-less Route (Gom nhóm các route yêu cầu Admin)
    {
        path: 'admin-group',
        canActivate: [authGuard],
        children: [
            // 8. Guarded Route + 9. Static Data
            {
                path: 'dashboard',
                loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent),
                data: {
                    title: 'Admin Dashboard',
                    permissions: ['READ', 'WRITE', 'DELETE']
                }
            },
            // Redirect bên trong group
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },

    // 13. Route with Providers (Service chỉ tồn tại trong nhánh này)
    {
        path: 'special-feature',
        loadComponent: () => import('./pages/api-demo/api-demo.component').then(m => m.ApiDemoComponent),
        providers: [RouteLocalService],
        title: 'Tính Năng Đặc Biệt'
    },

    // 8. canDeactivate Guard Demo
    {
        path: 'communication-demo',
        loadComponent: () => import('./pages/communication-demo/communication-demo.component').then(m => m.CommunicationDemoComponent),
        canDeactivate: [deactivateGuard],
        title: 'Demo Giao Tiếp'
    },

    // 14. Route with Custom Matcher
    {
        matcher: legacyMatcher,
        loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
        data: { mode: 'legacy-redirect' }
    },

    // Các route demo khác
    { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
    { path: 'notifications-demo', loadComponent: () => import('./pages/notifications-demo/notifications-demo.component').then(m => m.NotificationsDemoComponent) },
    { path: 'storage-demo', loadComponent: () => import('./pages/storage-demo/storage-demo.component').then(m => m.StorageDemoComponent) },
    { path: 'admin', redirectTo: 'admin-group/dashboard', pathMatch: 'full' },

    // 6. Wildcard Route (404) - Luôn để ở cuối cùng
    {
        path: '**',
        component: NotFoundComponent,
        title: '404 - Không Tìm Thấy'
    }
];
