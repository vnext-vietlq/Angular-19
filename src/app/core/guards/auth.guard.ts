import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
    const router = inject(Router);

    // Demo: Giả định user đã login (có thể thay bằng logic thực tế)
    const isLoggedIn = true;

    console.log('AuthGuard: Checking access to', state.url);

    if (isLoggedIn) {
        return true;
    } else {
        // Chuyển hướng về home nếu chưa login
        return router.parseUrl('/home');
    }
};
