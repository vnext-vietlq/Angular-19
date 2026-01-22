import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

export interface ApiRequestOptions {
    headers?: HttpHeaders | { [header: string]: string | string[] };
    params?: HttpParams | { [param: string]: string | string[] };
    retryCount?: number;
}

/**
 * Service base cho các API calls
 */
@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private readonly defaultRetryCount = 1;

    constructor(private http: HttpClient) { }

    /**
     * GET request
     */
    get<T>(url: string, options?: ApiRequestOptions): Observable<T> {
        return this.http.get<T>(url, this.buildOptions(options))
            .pipe(
                retry(options?.retryCount ?? this.defaultRetryCount),
                catchError(this.handleError)
            );
    }

    /**
     * POST request
     */
    post<T>(url: string, body: any, options?: ApiRequestOptions): Observable<T> {
        return this.http.post<T>(url, body, this.buildOptions(options))
            .pipe(
                retry(options?.retryCount ?? this.defaultRetryCount),
                catchError(this.handleError)
            );
    }

    /**
     * PUT request
     */
    put<T>(url: string, body: any, options?: ApiRequestOptions): Observable<T> {
        return this.http.put<T>(url, body, this.buildOptions(options))
            .pipe(
                retry(options?.retryCount ?? this.defaultRetryCount),
                catchError(this.handleError)
            );
    }

    /**
     * PATCH request
     */
    patch<T>(url: string, body: any, options?: ApiRequestOptions): Observable<T> {
        return this.http.patch<T>(url, body, this.buildOptions(options))
            .pipe(
                retry(options?.retryCount ?? this.defaultRetryCount),
                catchError(this.handleError)
            );
    }

    /**
     * DELETE request
     */
    delete<T>(url: string, options?: ApiRequestOptions): Observable<T> {
        return this.http.delete<T>(url, this.buildOptions(options))
            .pipe(
                retry(options?.retryCount ?? this.defaultRetryCount),
                catchError(this.handleError)
            );
    }

    /**
     * Xây dựng options cho HTTP request
     */
    private buildOptions(options?: ApiRequestOptions): {
        headers?: HttpHeaders | { [header: string]: string | string[] };
        params?: HttpParams | { [param: string]: string | string[] };
    } {
        return {
            headers: options?.headers,
            params: options?.params
        };
    }

    /**
     * Xử lý lỗi HTTP
     */
    private handleError(error: HttpErrorResponse): Observable<never> {
        let errorMessage = 'Đã xảy ra lỗi không xác định';

        if (error.error instanceof ErrorEvent) {
            // Lỗi client-side
            errorMessage = `Lỗi: ${error.error.message}`;
        } else {
            // Lỗi server-side
            errorMessage = `Mã lỗi: ${error.status}\nThông báo: ${error.message}`;

            // Xử lý các mã lỗi cụ thể
            switch (error.status) {
                case 400:
                    errorMessage = 'Yêu cầu không hợp lệ';
                    break;
                case 401:
                    errorMessage = 'Chưa xác thực';
                    break;
                case 403:
                    errorMessage = 'Không có quyền truy cập';
                    break;
                case 404:
                    errorMessage = 'Không tìm thấy tài nguyên';
                    break;
                case 500:
                    errorMessage = 'Lỗi máy chủ nội bộ';
                    break;
                case 503:
                    errorMessage = 'Dịch vụ không khả dụng';
                    break;
            }
        }

        console.error('API Error:', errorMessage, error);
        return throwError(() => new Error(errorMessage));
    }
}
