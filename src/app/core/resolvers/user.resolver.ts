import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { delay } from 'rxjs';

export const userResolver: ResolveFn<any> = (route, state) => {
    const http = inject(HttpClient);
    const id = route.paramMap.get('id');

    console.log('UserResolver: Fetching data for user', id);

    // Demo: Fetch data từ API và giả lập delay để thấy hiệu ứng resolve
    return http.get(`https://jsonplaceholder.typicode.com/users/${id}`).pipe(
        delay(1000)
    );
};
