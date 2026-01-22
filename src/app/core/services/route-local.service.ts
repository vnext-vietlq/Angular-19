import { Injectable } from '@angular/core';

@Injectable()
export class RouteLocalService {
    private value = 'Dữ liệu từ Route-level Provider';

    getValue() {
        return this.value;
    }
}
