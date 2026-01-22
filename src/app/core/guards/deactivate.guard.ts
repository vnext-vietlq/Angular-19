import { CanDeactivateFn } from '@angular/router';

export const deactivateGuard: CanDeactivateFn<any> = (component) => {
    // Demo: Hỏi ý kiến người dùng trước khi rời trang
    // Trong thực tế, bạn có thể kiểm tra component.hasUnsavedChanges()
    console.log('DeactivateGuard: Checking if user can leave...');

    const confirmLeave = confirm('Bạn có chắc chắn muốn rời khỏi trang này? Mọi thay đổi chưa lưu sẽ bị mất.');
    return confirmLeave;
};
