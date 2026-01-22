import { Injectable, signal, computed } from '@angular/core';
import { fromEvent } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

export interface WindowSize {
    width: number;
    height: number;
}

export type BreakpointType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

/**
 * Service để theo dõi kích thước màn hình và breakpoints
 */
@Injectable({
    providedIn: 'root'
})
export class WindowSizeService {
    // Signals cho reactive state
    private windowSizeSignal = signal<WindowSize>({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0
    });

    // Public readonly signals
    readonly windowSize = this.windowSizeSignal.asReadonly();

    // Computed breakpoint dựa trên Tailwind CSS breakpoints
    readonly breakpoint = computed<BreakpointType>(() => {
        const width = this.windowSizeSignal().width;
        if (width < 640) return 'xs';
        if (width < 768) return 'sm';
        if (width < 1024) return 'md';
        if (width < 1280) return 'lg';
        if (width < 1536) return 'xl';
        return '2xl';
    });

    // Computed helpers
    readonly isMobile = computed(() => this.windowSizeSignal().width < 768);
    readonly isTablet = computed(() => {
        const width = this.windowSizeSignal().width;
        return width >= 768 && width < 1024;
    });
    readonly isDesktop = computed(() => this.windowSizeSignal().width >= 1024);

    constructor() {
        if (typeof window !== 'undefined') {
            // Lắng nghe sự kiện resize với debounce
            fromEvent(window, 'resize')
                .pipe(debounceTime(150))
                .subscribe(() => {
                    this.updateWindowSize();
                });
        }
    }

    private updateWindowSize(): void {
        this.windowSizeSignal.set({
            width: window.innerWidth,
            height: window.innerHeight
        });
    }

    /**
     * Kiểm tra breakpoint hiện tại
     */
    isBreakpoint(breakpoint: BreakpointType): boolean {
        return this.breakpoint() === breakpoint;
    }

    /**
     * Kiểm tra có phải breakpoint nhỏ hơn hoặc bằng
     */
    isBreakpointDown(breakpoint: BreakpointType): boolean {
        const breakpoints: BreakpointType[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
        const currentIndex = breakpoints.indexOf(this.breakpoint());
        const targetIndex = breakpoints.indexOf(breakpoint);
        return currentIndex <= targetIndex;
    }

    /**
     * Kiểm tra có phải breakpoint lớn hơn hoặc bằng
     */
    isBreakpointUp(breakpoint: BreakpointType): boolean {
        const breakpoints: BreakpointType[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
        const currentIndex = breakpoints.indexOf(this.breakpoint());
        const targetIndex = breakpoints.indexOf(breakpoint);
        return currentIndex >= targetIndex;
    }
}
